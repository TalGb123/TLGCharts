import { useEffect, useRef } from "react";
import {
  createChart,
  CandlestickSeries,
  ColorType,
  type IChartApi,
  type ISeriesApi,
  type UTCTimestamp,
} from "lightweight-charts";
import { type Candle } from "../assets/constants/types.ts";

interface ChartCanvasProps {
  candles: Candle[];
  dark?: boolean;
}

export function ChartCanvas({ candles, dark = true }: ChartCanvasProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const chartRef = useRef<IChartApi | null>(null);
    const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const chart = createChart(containerRef.current, {
            autoSize: true,
            layout: {
                background: { type: ColorType.Solid, color: dark ? "#131722" : "#ffffff" },
                textColor: dark ? "#d1d4dc" : "#131722",
            },
            grid: {
                vertLines: { color: dark ? "#1e222d" : "#e1e3eb" },
                horzLines: { color: dark ? "#1e222d" : "#e1e3eb" },
            },
            crosshair: {
                mode: 0,
            },
            timeScale: {
                borderColor: dark ? "#2a2e39" : "#d1d4dc",
                timeVisible: true,
                secondsVisible: false,
            },
            rightPriceScale: {
                borderColor: dark ? "#2a2e39" : "#d1d4dc",
            },
        });

        const candleSeries = chart.addSeries(CandlestickSeries, {
            upColor: "#26a69a",
            downColor: "#ef5350",
            borderVisible: false,
            wickUpColor: "#26a69a",
            wickDownColor: "#ef5350",
        });

        chartRef.current = chart;
        seriesRef.current = candleSeries;

        return () => {
            chart.remove();
            chartRef.current = null;
            seriesRef.current = null;
        };
    }, [dark]);

    useEffect(() => {
        if (!seriesRef.current || !chartRef.current) return;

        seriesRef.current.setData(
            candles.map((c) => ({
                time: c.time as UTCTimestamp,
                open: c.open,
                high: c.high,
                low: c.low,
                close: c.close,
            }))
        );
        chartRef.current.timeScale().fitContent();
    }, [candles]);

    return <div ref={containerRef} style={{ width: "100%", height: "100%" }} />;
}