// src/pages/HomePage/HomePage.jsx

import { useState, useEffect, useContext } from "react";
import axios from "axios";
import InfoGrid from "modules/home/InfoGrid";
import {
    ActionButton,
    MainGrid,
    TotalCardDifference,
    TotalCardQuantity,
} from "./HomePage.styled";
import PageInfoBox from "shared/components/common/PageInfoBox";
import MainChart from "modules/home/MainChart";
import CategoriesTable from "shared/components/categories/CategoriesTable";
import StatusLabel from "shared/components/common/StatusLabel";
import Line from "shared/components/common/Line";
import { ebayImage, rimImage } from "images/home";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { LuArrowUpRight, LuArrowDownRight } from "react-icons/lu";
import Modal from "@mui/material/Modal";
import { useRouter } from "@tanstack/react-router";
import { ParsingContext } from "../../contexts/ParsingContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

dayjs.extend(utc);

// Объявляем динамический URL API
const API_URL = import.meta.env.VITE_API_URL;

async function sendLog(message, session_id) {
    try {
        await axios.post(`${API_URL}/logs`, {
            message,
            session_id,
        });
    } catch (error) {
        console.error("Ошибка при отправке лога:", error);
    }
}

export default function HomePage() {
    const router = useRouter();
    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [parserLink, setParserLink] = useState("");
    const [totalParts, setTotalParts] = useState(0);
    const [previousTotalParts, setPreviousTotalParts] = useState(0);
    const [growthPercentage, setGrowthPercentage] = useState(0);

    const [totalAdsOnEbay, setTotalAdsOnEbay] = useState(0);
    const [previousTotalAdsOnEbay, setPreviousTotalAdsOnEbay] = useState(0);
    const [growthPercentageEbay, setGrowthPercentageEbay] = useState(0);
    const [addedLast24HoursByCategory, setAddedLast24HoursByCategory] = useState([]);
    const [chartData, setChartData] = useState([]);

    const {
        sessionId,
        status: parsingStatus,
        isParsing,
        startParsing,
        stopParsing,
    } = useContext(ParsingContext);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoadingCategories(true);
                const response = await axios.get(`${API_URL}/categories`);
                const data = response.data.data;
                const categoriesWithKeys = data.map((category, index) => ({
                    ...category,
                    key: category.categoryName || index,
                    categoryName: category.categoryName,
                    quantity: category.count,
                }));
                setCategories(categoriesWithKeys);
                setLoadingCategories(false);
            } catch (error) {
                console.error("Ошибка при загрузке категорий:", error);
                setLoadingCategories(false);
            }
        };

        const fetchTotalParts = async () => {
            try {
                const response = await axios.get(`${API_URL}/statistics/total-parts`);
                const currentTotalParts = response.data.totalParts;

                if (previousTotalParts > 0) {
                    const growth = ((currentTotalParts - previousTotalParts) / previousTotalParts) * 100;
                    setGrowthPercentage(growth.toFixed(2));
                }

                setPreviousTotalParts(currentTotalParts);
                setTotalParts(currentTotalParts);
            } catch (error) {
                console.error("Ошибка при загрузке общего количества товаров:", error);
            }
        };

        const fetchTotalAdsOnEbay = async () => {
            try {
                const response = await axios.get(`${API_URL}/statistics/total-ads-on-ebay`);
                const currentTotalAdsOnEbay = response.data.totalAdsOnEbay;

                if (previousTotalAdsOnEbay > 0) {
                    const growth = ((currentTotalAdsOnEbay - previousTotalAdsOnEbay) / previousTotalAdsOnEbay) * 100;
                    setGrowthPercentageEbay(growth.toFixed(2));
                }

                setPreviousTotalAdsOnEbay(currentTotalAdsOnEbay);
                setTotalAdsOnEbay(currentTotalAdsOnEbay);
            } catch (error) {
                console.error("Ошибка при загрузке количества объявлений на eBay:", error);
            }
        };

        const fetchAddedLast24HoursByCategory = async () => {
            try {
                const response = await axios.get(`${API_URL}/statistics/added-by-category-last-24-hours`);
                console.log("Added Last 24 Hours By Category Response:", response.data);

                const formattedData = response.data.data.map((item) => ({
                    categoryName: item.category,
                    quantity: item.count,
                }));

                setAddedLast24HoursByCategory(formattedData);
            } catch (error) {
                console.error("Ошибка при загрузке товаров за последние 24 часа по категориям:", error);
            }
        };

        const fetchChartData = async () => {
            try {
                const response = await axios.get(`${API_URL}/statistics/products-per-day`);
                const data = response.data.data;
                console.log("Chart Data:", data);
                setChartData(data);
            } catch (error) {
                console.error("Ошибка при загрузке данных для графика:", error);
            }
        };

        const fetchAllData = async () => {
            await fetchCategories();
            await fetchTotalParts();
            await fetchTotalAdsOnEbay();
            await fetchAddedLast24HoursByCategory();
            await fetchChartData();
        };

        fetchAllData();

        const interval = setInterval(() => {
            fetchTotalParts();
            fetchTotalAdsOnEbay();
            fetchAddedLast24HoursByCategory();
            fetchChartData();
        }, 10000);

        return () => clearInterval(interval);
    }, [previousTotalParts, previousTotalAdsOnEbay]);

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setParserLink("");
    };

    const handleLinkChange = (e) => setParserLink(e.target.value);

    const handleStartParser = async () => {
        if (!parserLink) {
            toast.warning("Пожалуйста, введите ссылку для парсинга.");
            return;
        }

        try {
            new URL(parserLink);
        } catch (_) {
            toast.warning("Пожалуйста, введите корректный URL.");
            return;
        }

        try {
            await startParsing(parserLink);
            await sendLog("Парсинг запущен.", sessionId);
            toast.success("Парсинг успешно запущен.");
        } catch (error) {
            console.error("Ошибка при запуске парсера:", error);
            toast.error("Не удалось запустить парсер.");
        } finally {
            handleCloseModal();
        }
    };

    const handleStopParser = async () => {
        try {
            await stopParsing();
            if (sessionId) {
                await sendLog("Парсер остановлен пользователем.", sessionId);
            }
            toast.success("Парсер успешно остановлен.");
        } catch (error) {
            console.error("Ошибка при остановке парсера:", error);
            toast.error("Не удалось остановить парсер.");
        }
    };

    const goToLogsPage = () => {
        router.navigate({ to: "/log" });
    };

    return (
        <MainGrid container spacing={8} margin={0}>
            <InfoGrid>
                <PageInfoBox
                    gap={30}
                    className="total-card"
                    variant="h5"
                    title="Total parts"
                    date={dayjs().format("hh:mm A, DD MMM")}
                >
                    <div>
                        <TotalCardDifference color={growthPercentage >= 0 ? "success" : "error"}>
                            {growthPercentage}% <LuArrowUpRight />
                        </TotalCardDifference>
                        <TotalCardQuantity variant="title1">
                            {totalParts.toLocaleString("en")}
                        </TotalCardQuantity>
                    </div>
                    <img src={rimImage} alt="parts" className="total-card__image" />
                </PageInfoBox>

                <PageInfoBox
                    gap={30}
                    className="total-card"
                    variant="h5"
                    title="Total Ads on eBay"
                    date={dayjs().format("hh:mm A, DD MMM")}
                >
                    <div>
                        <TotalCardDifference color={growthPercentageEbay >= 0 ? "success" : "error"}>
                            {growthPercentageEbay}% {growthPercentageEbay >= 0 ? <LuArrowUpRight /> : <LuArrowDownRight />}
                        </TotalCardDifference>
                        <TotalCardQuantity variant="title1">
                            {totalAdsOnEbay.toLocaleString("en")}
                        </TotalCardQuantity>
                    </div>
                    <img src={ebayImage} alt="eBay Ads" className="total-card__image" />
                </PageInfoBox>
            </InfoGrid>
            <Line />

            <PageInfoBox className="chart" title="Products Added Over Time">
                <MainChart data={chartData} />
            </PageInfoBox>

            <InfoGrid>
                <PageInfoBox gap={16} title="Quantity by category" className="category">
                    <CategoriesTable data={categories} loading={loadingCategories} />
                </PageInfoBox>

                <PageInfoBox gap={16} title="Added in the last 24 hours by category" className="category">
                    {addedLast24HoursByCategory.length > 0 ? (
                        <CategoriesTable data={addedLast24HoursByCategory} />
                    ) : (
                        <TotalCardQuantity variant="title1">
                            No data available.
                        </TotalCardQuantity>
                    )}
                </PageInfoBox>

                <PageInfoBox gap={16} title="Quick Action" className="actions">
                    <StatusLabel status={parsingStatus} />
                    <ActionButton onClick={handleOpenModal}>Start new parser</ActionButton>
                    <ActionButton onClick={handleStopParser} disabled={!isParsing}>
                        Stop parser
                    </ActionButton>
                    <ActionButton onClick={goToLogsPage}>Check log</ActionButton>
                </PageInfoBox>
            </InfoGrid>

            <Modal
                open={isModalOpen}
                onClose={handleCloseModal}
                aria-labelledby="modal-title"
                aria-describedby="modal-description"
            >
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        backgroundColor: "white",
                        padding: "20px",
                        borderRadius: "8px",
                        boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
                        maxWidth: "400px",
                        width: "100%",
                    }}
                >
                    <h2 id="modal-title">Start New Parser</h2>
                    <input
                        type="text"
                        value={parserLink}
                        onChange={handleLinkChange}
                        placeholder="Enter link here"
                        style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
                    />
                    <ActionButton onClick={handleStartParser} disabled={!parserLink}>
                        Start
                    </ActionButton>
                </div>
            </Modal>

        </MainGrid>
    );
}
