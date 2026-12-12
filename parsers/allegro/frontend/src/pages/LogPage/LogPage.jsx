// src/pages/LogPage.jsx

import { useNavigate, useSearch } from "@tanstack/react-router";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import PageTitle from "shared/components/common/PageTitle";
import StatusChip from "shared/components/common/StatusChip";
import MainDataGrid from "shared/components/grid/DataGrid/MainDataGrid";
import axios from 'axios';
import ReactPaginate from 'react-paginate';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { PaginationContainer, Select } from "shared/components/grid/DataGrid/MainDataGrid.styled.jsx";
import Calendar from 'shared/components/common/Calendar';
import PropTypes from 'prop-types';

const API_URL = import.meta.env.VITE_API_URL;

export default function LogPage() {
    const navigate = useNavigate();
    const { page = 1, limit = 24, date: dateParam = '' } = useSearch({ strict: false });

    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(parseInt(page, 10) || 1);
    const [itemsPerPage, setItemsPerPage] = useState(parseInt(limit, 10) || 24);
    const [totalPages, setTotalPages] = useState(0);

    const [date, setDate] = useState(dateParam);

    const columns = [
        {
            name: 'Start Time',
            key: 'start_time',
            renderCell: ({ row }) => {
                if (!row.start_time) {
                    console.warn(`Missing start_time for log: ${JSON.stringify(row)}`);
                    return 'No Date';
                }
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
                if (!row.end_time) {
                    console.warn(`Missing end_time for log: ${JSON.stringify(row)}`);
                    return 'No Date';
                }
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

    const fetchLogs = async (page, limit, dateFilter = '') => {
        try {
            setLoading(true);
            setError(null);
            const url = `${API_URL}/all-logs`;
            const params = { page, limit };

            if (dateFilter) {
                params.date = dateFilter;
            }

            const response = await axios.get(url, { params });

            if (response.data && response.data.logs) {
                console.log('Fetched logs:', response.data.logs);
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

    const handleDateChange = (value) => {
        if (!value) {
            setDate('');
            setCurrentPage(1);
            navigate({
                search: (prev) => ({
                    ...prev,
                    date: '',
                    page: 1,
                }),
            });
            fetchLogs(1, itemsPerPage, '');
            return;
        }
        const formattedDate = dayjs(value).format('YYYY-MM-DD');
        setDate(formattedDate);
        setCurrentPage(1);
        navigate({
            search: (prev) => ({
                ...prev,
                date: formattedDate,
                page: 1,
            }),
        });
        fetchLogs(1, itemsPerPage, formattedDate);
    };

    const handlePageChange = (selectedItem) => {
        const newPage = selectedItem.selected + 1;
        if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            navigate({
                search: (prev) => ({
                    ...prev,
                    page: newPage,
                }),
            });
            fetchLogs(newPage, itemsPerPage, date);
        }
    };

    const handleItemsPerPageChange = (e) => {
        const newLimit = parseInt(e.target.value, 10);
        setItemsPerPage(newLimit);
        setCurrentPage(1);
        navigate({
            search: (prev) => ({
                ...prev,
                limit: newLimit,
                page: 1,
            }),
        });
        fetchLogs(1, newLimit, date);
    };

    useEffect(() => {
        fetchLogs(currentPage, itemsPerPage, date);
    }, [currentPage, itemsPerPage, date]);

    return (
        <>
            <PageTitle title="Log" />

            <div style={{ margin: '20px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Calendar
                    value={date}
                    onChange={handleDateChange}
                    disableFuture
                />
                {date && (
                    <button onClick={() => handleDateChange(null)}>
                        Сбросить дату
                    </button>
                )}
            </div>

            <MainDataGrid
                label="Latest logs"
                columns={columns}
                rows={logs}
                currentPage={currentPage}
                limit={itemsPerPage}
                headerRowHeight={32}
                loading={loading}
                pagination={false}
            />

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

            {loading && <div style={{ textAlign: 'center', marginTop: '20px' }}>Loading...</div>}
            {error && <div style={{ color: 'red', textAlign: 'center', marginTop: '20px' }}>{error}</div>}

            <ToastContainer />
        </>
    );
}

LogPage.propTypes = {
    // Дополнительно: описание пропсов при необходимости
};
