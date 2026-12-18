import styled from "styled-components";

export const AppContainer = styled.div<{ $dark: boolean }>`
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    background-color: ${({ $dark }) => ($dark ? "#131722" : "#ffffff")};
    color: ${({ $dark }) => ($dark ? "#d1d4dc" : "#131722")};
`;