import { useEffect, useState } from "react";
import {
  type LoaderFunctionArgs,
  useLoaderData,
  useNavigate,
  useNavigation,
  useRevalidator,
  useSearchParams,
} from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { DOMAIN, INTERVAL_RANGES, TIMEFRAMES } from "../assets/constants/constants";
import { type Candle } from "../assets/constants/types";
import { useAppContext } from "../App";
import { ChartCanvas } from "./ChartCanvas";
import * as S from "../style/ChartStyle";

export interface ChartLoaderData {
  symbol: string;
  interval: string;
  candles: Candle[];
  error: string | null;
}

export async function chartLoader({ params, request }: LoaderFunctionArgs): Promise<ChartLoaderData> {
    const symbol = (params.symbol || "PLTR").toUpperCase();
    const url = new URL(request.url);
    const interval = url.searchParams.get("interval") || "1d";
    const refresh = url.searchParams.get("refresh") || "false";
    const range = INTERVAL_RANGES[interval] || "1y";

    try {
        const res = await fetch(
            `${DOMAIN}/candles/${encodeURIComponent(symbol)}?interval=${interval}&range=${range}&refresh=${refresh}`
        );
        if (!res.ok) {
            return { symbol, interval, candles: [], error: `Server returned ${res.status}` };
        }
        const candles = await res.json();
        return { symbol, interval, candles: Array.isArray(candles) ? candles : [], error: null };
    } catch {
        return { symbol, interval, candles: [], error: "Backend unreachable" };
    }
}

export default function ChartWorkspace() {
    const { symbol, interval, candles, error } = useLoaderData() as ChartLoaderData;
    const { themeMode, toggleTheme } = useAppContext();
    const navigate = useNavigate();
    const navigation = useNavigation();
    const revalidator = useRevalidator();
    const [searchParams, setSearchParams] = useSearchParams();

    const [tickerInput, setTickerInput] = useState(symbol);

    useEffect(() => {
        setTickerInput(symbol);
    }, [symbol]);

    const handleTickerSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const next = tickerInput.trim().toUpperCase();
        if (next) {
            navigate(`/${next}?interval=${interval}`);
        }
    };

    const handleTimeframeChange = (tf: string) => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.set("interval", tf);
        nextParams.delete("refresh");
        setSearchParams(nextParams);
    };

    const handleRefresh = () => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.set("refresh", "true");
        setSearchParams(nextParams, { replace: true });
        revalidator.revalidate();
    };

    const isDark = themeMode === "dark";
    const isLoading = navigation.state === "loading" || revalidator.state === "loading";

    return (
        <S.WorkspaceContainer>
            <S.ChartTopBar $dark={isDark}>
                <form onSubmit={handleTickerSubmit}>
                    <S.TickerInput
                        $dark={isDark}
                        value={tickerInput}
                        onChange={(e) => setTickerInput(e.target.value)}
                    />
                </form>

                <Divider orientation="vertical" flexItem sx={{ my: 0.75 }} />

                <Box sx={{ display: "flex", gap: 0.5 }}>
                    {TIMEFRAMES.map((tf) => (
                        <S.TimeframeButton
                        key={tf.value}
                        size="small"
                        $active={interval === tf.value}
                        onClick={() => handleTimeframeChange(tf.value)}
                        >
                        {tf.label}
                        </S.TimeframeButton>
                    ))}
                </Box>

                <Divider orientation="vertical" flexItem sx={{ my: 0.75 }} />

                <Button size="small" onClick={handleRefresh} sx={{ minWidth: "auto", px: 1 }}>
                    Refresh
                </Button>

                {isLoading && (
                    <Typography variant="caption" color="text.secondary">
                        Loading...
                    </Typography>
                )}
                {error && (
                    <Typography variant="caption" color="error">
                        {error}
                    </Typography>
                )}

                <Box sx={{ flexGrow: 1 }} />

                <Button size="small" onClick={toggleTheme} sx={{ minWidth: "auto", px: 1 }}>
                    {isDark ? "Light" : "Dark"}
                </Button>
            </S.ChartTopBar>

            <S.CanvasArea>
                <ChartCanvas candles={candles} dark={isDark} />
            </S.CanvasArea>
        </S.WorkspaceContainer>
    );
}