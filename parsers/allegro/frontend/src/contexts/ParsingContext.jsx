// src/contexts/ParsingContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export const ParsingContext = createContext();

export const ParsingProvider = ({ children }) => {
    const API_URL = import.meta.env.VITE_API_URL;

    const [sessionId, setSessionId] = useState(() => localStorage.getItem('sessionId') || null);
    const [status, setStatus] = useState(() => localStorage.getItem('status') || 'Ready');
    const [isParsing, setIsParsing] = useState(() => localStorage.getItem('status') === 'In Progress');

    const notifyStatusChange = (newStatus) => {
        switch (newStatus) {
            case 'In Progress':
                toast.success("Парсинг запущен успешно.");
                break;
            case 'Stopped':
                toast.info("Парсинг остановлен.");
                break;
            case 'Error':
                toast.error("Произошла ошибка при парсинге.");
                break;
            default:
                break;
        }
    };

    const startParsing = async (link) => {
        if (!link) {
            toast.warning("Пожалуйста, введите ссылку для парсинга.");
            return;
        }

        try {
            new URL(link); // Проверка корректности URL
        } catch (_) {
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
            console.error('Ошибка при запуске парсинга:', error);
            setStatus('Error');
            setIsParsing(false);
            localStorage.setItem('status', 'Error');
            toast.error("Ошибка при запуске парсинга.");
        }
    };

    const stopParsing = async () => {
        if (!isParsing || !sessionId) {
            toast.error("Нет активной сессии для остановки.");
            return;
        }

        try {
            await axios.post(`${API_URL}/stop-parser`, { session_id: sessionId });
            setStatus('Stopped');
            setIsParsing(false);
            setSessionId(null);
            localStorage.removeItem('sessionId');
            localStorage.setItem('status', 'Stopped');
            toast.info("Парсинг остановлен.");
        } catch (error) {
            console.error('Ошибка при остановке парсинга:', error);
            setStatus('Error');
            setIsParsing(false);
            localStorage.setItem('status', 'Error');
            toast.error("Ошибка при остановке парсинга.");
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
            notifyStatusChange(currentStatus);
        } catch (error) {
            console.error("Ошибка при получении статуса парсинга:", error);
            setStatus('Error');
            setIsParsing(false);
            localStorage.setItem('status', 'Error');
            notifyStatusChange('Error');
        }
    };

    useEffect(() => {
        fetchParsingStatus();
        const interval = setInterval(() => {
            fetchParsingStatus();
        }, 10000); // каждые 10 секунд

        return () => clearInterval(interval);
    }, [sessionId]);

    return (
        <ParsingContext.Provider value={{
            sessionId,
            status,
            isParsing,
            startParsing,
            stopParsing,
            fetchParsingStatus,
            setStatus,
            setSessionId,
            setIsParsing,
        }}>
            {children}
        </ParsingContext.Provider>
    );
};
