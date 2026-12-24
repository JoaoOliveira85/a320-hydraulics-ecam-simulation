import { SimulationControls } from "components/SimulationControls/SimulationControls";
import { Ecam } from "components";
import { HydraulicContextProvider } from "context";
import "./LayoutConstructor.scss";

export const LayoutConstructor = () => {
  return (
    <div className="layout">
      <HydraulicContextProvider>
        <div className="left-container">
          <Ecam />
        </div>
        <div className="right-container">
          <SimulationControls />
        </div>
      </HydraulicContextProvider>
    </div>
  );
};
