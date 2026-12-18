import { useMemo, useState } from "react";
import { Outlet, useOutletContext } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import * as S from "./AppStyle.tsx";

export interface AppOutletContext {
  themeMode: "dark" | "light";
  toggleTheme: () => void;
}

export function useAppContext() {
  return useOutletContext<AppOutletContext>();
}

function App() {
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const toggleTheme = () => setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: themeMode,
          background: {
            default: themeMode === "dark" ? "#131722" : "#ffffff",
            paper: themeMode === "dark" ? "#1e222d" : "#f8f9fd",
          },
          primary: {
            main: "#2962ff",
          },
        },
        typography: {
          fontSize: 12,
        },
      }),
    [themeMode]
  );

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <S.AppContainer $dark={themeMode === "dark"}>
        <Outlet context={{ themeMode, toggleTheme }} />
      </S.AppContainer>
    </ThemeProvider>
  );
}

export default App;