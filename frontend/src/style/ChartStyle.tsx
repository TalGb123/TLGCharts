import styled from "styled-components";
import Button from "@mui/material/Button";
import InputBase from "@mui/material/InputBase";

export const WorkspaceContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
`;

export const ChartTopBar = styled.div<{ $dark: boolean }>`
    height: 40px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    border-bottom: 1px solid ${({ $dark }) => ($dark ? "#2a2e39" : "#e0e3eb")};
    background-color: ${({ $dark }) => ($dark ? "#131722" : "#ffffff")};
`;

export const TickerInput = styled(InputBase)<{ $dark: boolean }>`
    width: 90px;
    padding: 2px 8px;
    border-radius: 4px;
    background-color: ${({ $dark }) => ($dark ? "#1e222d" : "#f0f3fa")};
    font-weight: 700;
    font-size: 13px;

    input {
        text-transform: uppercase;
        padding: 0;
    }
`;

export const TimeframeButton = styled(Button)<{ $active?: boolean }>`
    min-width: 32px !important;
    padding: 2px 8px !important;
    font-weight: ${({ $active }) => ($active ? 700 : 400)} !important;
    color: ${({ $active }) => ($active ? "#2962ff" : "inherit")} !important;
`;

export const CanvasArea = styled.div`
    flex-grow: 1;
    position: relative;
    min-height: 0;
`;