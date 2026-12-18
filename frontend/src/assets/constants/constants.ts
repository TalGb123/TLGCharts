export const DOMAIN = "http://localhost:4545";

export const TIMEFRAMES = [
    { label: "5m", value: "5m" },
    { label: "15m", value: "15m" },
    { label: "1h", value: "1h" },
    { label: "D", value: "1d" },
    { label: "W", value: "1wk" },
];

export const INTERVAL_RANGES: Record<string, string> = {
    "5m": "7d",
    "15m": "30d",
    "1h": "6mo",
    "1d": "2y",
    "1wk": "5y",
};