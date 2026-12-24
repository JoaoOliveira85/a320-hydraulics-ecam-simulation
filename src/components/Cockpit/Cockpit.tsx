import "./Cockpit.scss";
import { CockpitComponent, OverheadComponent } from "components";
import { HydraulicContextProvider } from "context";

export const Cockpit = () => {
  return (
    <div className="cockpit">
      <HydraulicContextProvider>
        <div className="cockpit__overhead">
          <OverheadComponent />
        </div>
        <div className="cockpit__front">
          <CockpitComponent />
        </div>
      </HydraulicContextProvider>
    </div>
  );
};
