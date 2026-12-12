// src/modules/home/MainChart.jsx

import React from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { Chart } from "./MainChart.styled";

dayjs.extend(utc);

export default function MainChart({ data }) {
    // Фильтрация данных за последние 8 дней
    const getLast8DaysData = (data) => {
        const today = dayjs();
        const eightDaysAgo = today.subtract(8, "day");

        return data.filter((item) => dayjs(item.date).isAfter(eightDaysAgo));
    };

    const last8DaysData = getLast8DaysData(data);

    // Форматирование дат и извлечение значений
    const dates = last8DaysData?.map((item) => dayjs(item.date).format("D MMM")) || [];
    const values = last8DaysData?.map((item) => item.count) || [];

    return (
        <Chart
            tooltip={{ trigger: "none" }}
            xAxis={[{ data: dates, scaleType: "point" }]}
            series={[
                {
                    curve: "linear",
                    data: values,
                    disableHighlight: true,
                },
            ]}
            grid={{ horizontal: true }}
            axisHighlight={{ x: "none" }}
        />
    );
}
