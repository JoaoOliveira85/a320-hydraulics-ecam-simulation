import { LayoutConstructor } from "components";
import { ThemeProvider } from "@mui/material";
import { useTheme } from "hooks";
import { darkTheme, lightTheme } from "styles/themes";
import ErrorBoundary from "components/ErrorBoundary/ErrorBoundary";

export const App = () => {
  const { theme } = useTheme();

  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
        <LayoutConstructor />
      </ThemeProvider>
    </ErrorBoundary>
  );
};
