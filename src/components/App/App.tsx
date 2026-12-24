import { LayoutConstructor } from "components";
import ErrorBoundary from "components/ErrorBoundary/ErrorBoundary";

export const App = () => {
  return (
    <ErrorBoundary>
      <LayoutConstructor />
    </ErrorBoundary>
  );
};
