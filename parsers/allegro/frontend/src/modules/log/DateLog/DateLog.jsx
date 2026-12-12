// src/modules/log/DateLog.jsx

import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MainDataGrid from 'shared/components/grid/DataGrid/MainDataGrid';
import StatusChip from 'shared/components/common/StatusChip';
import Calendar from 'shared/components/common/Calendar';
import { DateLogBackdrop } from './DateLog.styled';
import dayjs from 'dayjs';
import ReactPaginate from 'react-paginate';
import { PaginationContainer, Select } from 'shared/components/grid/DataGrid/MainDataGrid.styled.jsx';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function DateLog({ date, isOpen, onClose, onDateChange }) {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(24);
    const [totalPages, setTotalPages] = useState(1);

    // Определяем столбцы для таблицы логов по дате
    const columns = [
        {
            name: 'Start Time',
            key: 'start_time',
            renderCell: ({ row }) => {
                const startTime = dayjs(row.start_time);
                if (!startTime.isValid()) {
                    console.error(`Invalid start_time: ${row.start_time}`);
                    return 'Invalid Date';
                }
                return startTime.format('YYYY-MM-DD HH:mm:ss');
            },
            width: '20%',
        },
        {
            name: 'End Time',
            key: 'end_time',
            renderCell: ({ row }) => {
                const endTime = dayjs(row.end_time);
                if (!endTime.isValid()) {
                    console.error(`Invalid end_time: ${row.end_time}`);
                    return 'Invalid Date';
                }
                return endTime.format('YYYY-MM-DD HH:mm:ss');
            },
            width: '20%',
        },
        {
            name: 'Status',
            key: 'status',
            renderCell: ({ row }) => <StatusChip status={row?.status} />,
            width: '15%',
        },
        {
            name: 'Found number of elements',
            key: 'foundNumberOfElements',
            renderCell: ({ row }) => row.foundNumberOfElements,
            width: '20%',
        },
        {
            name: 'Responsible',
            key: 'responsible',
            renderCell: ({ row }) => row.responsible,
            width: '25%',
        },
    ];

    // Функция для загрузки логов за выбранную дату
    const fetchLogsByDate = async (page, limit, selectedDate) => {
        try {
            setLoading(true);
            setError(null);
            const url = 'http://localhost:5000/api/all-logs';
            const params = {
                page,
                limit,
            };

            if (selectedDate) {
                params.date = selectedDate; // Формат: YYYY-MM-DD
            }

            const response = await axios.get(url, { params });

            if (response.data && response.data.logs) {
                setLogs(response.data.logs);
                setTotalPages(response.data.totalPages || 1);
                setCurrentPage(response.data.currentPage || 1);
            } else {
                setLogs([]);
                setTotalPages(1);
                setCurrentPage(1);
                console.error('No data received from the server');
                toast.error('Нет данных для отображения.');
            }

            setLoading(false);
        } catch (error) {
            console.error('Ошибка при получении данных:', error);
            setError('Не удалось загрузить логи. Пожалуйста, попробуйте позже.');
            setLoading(false);
            toast.error('Не удалось загрузить логи. Пожалуйста, попробуйте позже.');
        }
    };

    // Функция для обработки изменения даты через календарь
    const handleDateChange = (value) => {
        const formattedDate = dayjs(value).format('YYYY-MM-DD'); // Форматирование даты для API
        onDateChange(formattedDate);
        setCurrentPage(1); // Сбросить текущую страницу при изменении даты
        fetchLogsByDate(1, itemsPerPage, formattedDate);
    };

    // Функция для обработки закрытия модального окна
    const handleClose = () => {
        onClose();
        setLogs([]);
        setCurrentPage(1);
        setItemsPerPage(24);
        setTotalPages(1);
        setError(null);
    };

    // Обработка изменения страницы через ReactPaginate
    const handlePageChange = (selectedItem) => {
        const newPage = selectedItem.selected + 1;
        if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            fetchLogsByDate(newPage, itemsPerPage, date);
        }
    };

    // Обработка изменения количества элементов на странице
    const handleItemsPerPageChange = (e) => {
        const newLimit = parseInt(e.target.value, 10);
        setItemsPerPage(newLimit);
        setCurrentPage(1);
        fetchLogsByDate(1, newLimit, date);
    };

    // Загрузка логов при открытии модального окна или изменении даты
    useEffect(() => {
        if (isOpen && date) {
            fetchLogsByDate(currentPage, itemsPerPage, date);
        }
    }, [isOpen, date]);

    return (
        <>
            <DateLogBackdrop
                open={isOpen}
                onClose={handleClose}
            >
                <div style={{
                    position: 'relative',
                    padding: '20px',
                    borderRadius: '8px',
                    backgroundColor: '#fff',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    width: '90%',
                    maxWidth: '1000px',
                }}>
                    <h2>Logs for {dayjs(date).format('YYYY-MM-DD')}</h2>
                    <Calendar
                        value={date}
                        onChange={handleDateChange}
                        disableFuture
                    />
                    <MainDataGrid
                        label="Logs for selected date"
                        columns={columns}
                        rows={logs}
                        loading={loading}
                        pagination={false} // Используем ReactPaginate для пагинации
                        marginTop={20}
                    />

                    {/* Пагинация и выбор количества элементов */}
                    {totalPages > 1 && (
                        <PaginationContainer>
                            <div className="pagination">
                                <ReactPaginate
                                    previousLabel={'« Prev'}
                                    nextLabel={'Next »'}
                                    breakLabel={'...'}
                                    breakClassName={'break-me'}
                                    pageCount={totalPages}
                                    marginPagesDisplayed={2}
                                    pageRangeDisplayed={5}
                                    onPageChange={handlePageChange}
                                    containerClassName={'pagination'}
                                    activeClassName={'active'}
                                    disabledClassName={'disabled'}
                                    forcePage={currentPage - 1}
                                />
                            </div>
                            <div className="items-per-page">
                                <label htmlFor="itemsPerPage">Items per page:</label>
                                <Select
                                    id="itemsPerPage"
                                    value={itemsPerPage}
                                    onChange={handleItemsPerPageChange}
                                >
                                    <option value={5}>5</option>
                                    <option value={10}>10</option>
                                    <option value={20}>20</option>
                                    <option value={50}>50</option>
                                </Select>
                            </div>
                        </PaginationContainer>
                    )}

                    {/* Сообщение об Ошибке */}
                    {error && <div style={{ color: 'red', textAlign: 'center', marginTop: '20px' }}>{error}</div>}
                </div>
            </DateLogBackdrop>
            <ToastContainer />
        </>
    );
}

DateLog.propTypes = {
    date: PropTypes.string,
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onDateChange: PropTypes.func.isRequired,
};
