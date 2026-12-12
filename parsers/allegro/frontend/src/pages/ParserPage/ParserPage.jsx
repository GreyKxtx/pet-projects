// src/pages/ParserPage/ParserPage.jsx
import { useState, useEffect } from "react";
import axios from 'axios';
import SearchField from "modules/common/SearchField";
import InfoGrid from "modules/home/InfoGrid";
import PageTitle from "shared/components/common/PageTitle";
import StatusLabel from "shared/components/common/StatusLabel";
import { MainGrid } from "./ParserPage.styled";
import MainDataGrid from "shared/components/grid/DataGrid/MainDataGrid";
import StatusChip from "shared/components/common/StatusChip";
import Pagination from '@mui/material/Pagination';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_URL = import.meta.env.VITE_API_URL;

export default function ParserPage() {
    const [sessionId, setSessionId] = useState(() => localStorage.getItem('sessionId') || null);
    const [status, setStatus] = useState(() => localStorage.getItem('status') || 'Ready');
    const [isParsing, setIsParsing] = useState(() => localStorage.getItem('status') === 'In Progress');

    const [lastSellers, setLastSellers] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [loadingSellers, setLoadingSellers] = useState(true);
    const [logs, setLogs] = useState([]);
    const [loadingLogs, setLoadingLogs] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [limit] = useState(10);

    const isValidURL = (string) => {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    };

    const onParseClick = async (link) => {
        if (isParsing) {
            try {
                if (!sessionId) {
                    console.error("Нет активной сессии для остановки.");
                    toast.error("Нет активной сессии для остановки.");
                    return;
                }

                await axios.post(`${API_URL}/stop-parser`, { session_id: sessionId });
                setStatus('Stopped');
                setIsParsing(false);
                setSessionId(null);
                localStorage.removeItem('sessionId');
                localStorage.setItem('status', 'Stopped');
                setLogs([]);
                toast.success("Парсинг остановлен успешно.");
            } catch (error) {
                console.error('Ошибка при остановке парсинга:', error);
                setStatus('Error');
                setIsParsing(false);
                localStorage.setItem('status', 'Error');
                toast.error("Ошибка при остановке парсинга.");
            }
        } else {
            if (!link) {
                toast.warning("Пожалуйста, введите ссылку для парсинга.");
                return;
            }

            if (!isValidURL(link)) {
                toast.warning("Пожалуйста, введите корректный URL.");
                return;
            }

            try {
                setIsParsing(true);
                setStatus('In Progress');
                const response = await axios.post(`${API_URL}/parse`, { link: link });
                const newSessionId = response.data.session_id;
                setSessionId(newSessionId);
                localStorage.setItem('sessionId', newSessionId);
                localStorage.setItem('status', 'In Progress');
                toast.success("Парсинг запущен успешно.");
            } catch (error) {
                console.error('Ошибка при парсинге:', error);
                setStatus('Error');
                setIsParsing(false);
                localStorage.setItem('status', 'Error');
                toast.error("Ошибка при запуске парсинга.");
            }
        }
    };

    const fetchParsingStatus = async () => {
        if (!sessionId) {
            setStatus('Ready');
            setIsParsing(false);
            localStorage.setItem('status', 'Ready');
            return;
        }

        try {
            const response = await axios.get(`${API_URL}/parsing-status`, { params: { session_id: sessionId } });
            const currentStatus = response.data.status;
            setStatus(currentStatus);
            setIsParsing(currentStatus === 'In Progress');
            localStorage.setItem('status', currentStatus);
        } catch (error) {
            console.error("Ошибка при получении статуса парсинга:", error);
            setStatus('Error');
            setIsParsing(false);
            localStorage.setItem('status', 'Error');
        }
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoadingCategories(true);
                const response = await axios.get(`${API_URL}/categories`);
                setCategories(response.data.data);
                setLoadingCategories(false);
            } catch (error) {
                console.error("Ошибка при загрузке категорий:", error);
                setLoadingCategories(false);
            }
        };

        const fetchLastSellers = async () => {
            try {
                setLoadingSellers(true);
                const response = await axios.get(`${API_URL}/sellers`, { params: { page: 1, limit: 10 } });
                setLastSellers(response.data.sellers || []);
                setLoadingSellers(false);
            } catch (error) {
                console.error('Ошибка при получении данных продавцов:', error);
                setLoadingSellers(false);
            }
        };

        const fetchLogsData = async (page = 1) => {
            try {
                setLoadingLogs(true);
                const response = await axios.get(`${API_URL}/all-logs`, { params: { page, limit } });
                console.log("Полученные данные логов:", response.data.logs);
                setLogs(response.data.logs || []);
                setTotalPages(response.data.totalPages || 1);
                setCurrentPage(response.data.currentPage || 1);
                setLoadingLogs(false);
            } catch (error) {
                console.error('Ошибка при получении логов:', error);
                setLoadingLogs(false);
            }
        };

        const fetchAllData = async () => {
            await fetchCategories();
            await fetchLastSellers();
            await fetchLogsData(currentPage);
            await fetchParsingStatus();
        };

        fetchAllData();

        const interval = setInterval(() => {
            fetchParsingStatus();
            fetchLogsData(currentPage);
        }, 10000);

        return () => clearInterval(interval);
    }, [sessionId, currentPage, limit]);

    const sellersColumns = [
        {
            name: 'Name',
            key: 'sellerName',
            width: '30%',
        },
        {
            name: 'Link',
            key: 'sellerLink',
            width: '70%',
            renderCell: ({ row }) => (
                <a href={row.sellerLink} target="_blank" rel="noopener noreferrer">
                    {row.sellerLink}
                </a>
            ),
        },
    ];

    const categoriesColumns = [
        {
            name: 'Category',
            key: 'categoryName',
            width: '70%',
        },
        {
            name: 'Quantity',
            key: 'productCount',
            width: '30%',
            renderCell: ({ row }) => (
                <span>{row.productCount}</span>
            )
        },
    ];

    const logColumns = [
        {
            name: 'Start Time',
            key: 'start_time',
            width: '20%',
        },
        {
            name: 'End Time',
            key: 'end_time',
            width: '20%',
        },
        {
            name: 'Status',
            key: 'status',
            width: '20%',
            renderCell: ({ row }) => <StatusChip status={row?.status} />
        },
        {
            name: 'Found number of elements',
            key: 'foundNumberOfElements',
            width: '20%',
        },
        {
            name: 'Responsible',
            key: 'responsible',
            width: '20%',
        },
    ];

    const handlePageChange = (event, value) => {
        setCurrentPage(value);
    };

    return (
        <>
            <PageTitle title="Parser" />

            <SearchField
                disabled={isParsing}
                buttonColor={isParsing ? 'error' : 'primary'}
                buttonText={isParsing ? 'Stop' : 'Start'}
                onClick={onParseClick}
            />

            <StatusLabel status={status} />

            <MainGrid>
                <InfoGrid>
                    <MainDataGrid
                        label="Categories"
                        className="category grid"
                        columns={categoriesColumns}
                        rows={categories}
                        loading={loadingCategories}
                        headerRowHeight={32}
                    />

                    <MainDataGrid
                        label="Last sellers"
                        className="category grid"
                        columns={sellersColumns}
                        rows={lastSellers ?? []}
                        loading={loadingSellers}
                        headerRowHeight={32}
                    />
                </InfoGrid>

                <MainDataGrid
                    label="Latest logs"
                    className="grid"
                    columns={logColumns}
                    rows={logs ?? []}
                    loading={loadingLogs}
                    headerRowHeight={32}
                />

                {totalPages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                        <Pagination
                            count={totalPages}
                            page={currentPage}
                            onChange={handlePageChange}
                            color="primary"
                        />
                    </div>
                )}
            </MainGrid>

        </>
    );
}
