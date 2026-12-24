import { useContext, useMemo, useState } from "react";
import { OverheadPanel } from "./subComponents/OverheadPanel/OverheadPanel";
import EN from "constants/EN.json";
import { useHydraulicContext, useMediaQuery } from "hooks";
import { SimulationSettingsComponent } from "./subComponents/SimulationSettingsComponent/SimulationSettingsComponent";
import {
  Colors,
  HydraulicContextType,
  SimulationSettings,
  TypesOfPumps,
  TypesOfValves,
} from "types";
import { RealTimeData } from "./subComponents/RealTimeData";
import { FailureControls } from "./subComponents/FailureControls";
import { HydraulicContext } from "context";
import { Disclosure, Panel, Tabs } from "components/ui";
import "./SimulationControls.scss";

export const SimulationControls = () => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const isMediumOrBelow = useMediaQuery("(max-width:900px)");

  const context = useContext(HydraulicContext);
  const hydraulicSystem = useHydraulicContext(context);

  const {
    simControls: { resetSimulation, updateSettings },
    controls: { handlePumpButton, handleValveButton, handlePtuButton },
    pumps,
    valves,
    ptus,
  } = hydraulicSystem;

  const failureManager = (system: HydraulicContextType) => {
    return {
      onTriggerPumpFailure: (pump: TypesOfPumps) => {
        system.failures.handlePumpFailure(pump);
      },
      onTriggerValveFailure: (valve: TypesOfValves) => {
        system.failures.handleValveFailure(valve);
      },
      onTriggerLineLeak: (line: Colors) => {
        system.failures.handleLineLeak(line);
      },
    };
  };

  const { onTriggerPumpFailure, onTriggerValveFailure, onTriggerLineLeak } =
    failureManager(hydraulicSystem);

  const SECTION_LIST = useMemo(
    () => [
      {
        key: "overhead_panel",
        summary: EN.overhead_panel.title,
        details: (
          <OverheadPanel
            pumps={pumps}
            valves={valves}
            ptus={ptus}
            handlePumpButton={handlePumpButton}
            handleValveButton={handleValveButton}
            handlePtuButton={handlePtuButton}
          />
        ),
      },
      {
        key: "simulation_controls",
        summary: EN.simulation_controls.title,
        details: (
          <SimulationSettingsComponent
            onApplySettings={(updatedSettings: SimulationSettings) => {
              updateSettings(updatedSettings);
            }}
            onResetSettings={() => {
              resetSimulation();
            }}
          />
        ),
      },
      {
        key: "real_time_data",
        summary: EN.real_time_data.title,
        details: <RealTimeData />,
      },
      {
        key: "failures",
        summary: EN.failures.title,
        details: (
          <FailureControls
            onTriggerLineLeak={onTriggerLineLeak}
            onTriggerPumpFailure={onTriggerPumpFailure}
            onTriggerValveFailure={onTriggerValveFailure}
          />
        ),
      },
    ],
    [
      pumps,
      valves,
      ptus,
      handlePumpButton,
      handleValveButton,
      handlePtuButton,
      onTriggerLineLeak,
      onTriggerPumpFailure,
      onTriggerValveFailure,
      resetSimulation,
      updateSettings,
    ],
  );

  const introduction = (
    <p className="controls__text">{EN.simulation_controls.summary_text}</p>
  );

  return (
    <Panel title={EN.simulation_controls.panel_title}>
      {isMediumOrBelow ? (
        <Tabs
          label={EN.simulation_controls.panel_title}
          items={[
            {
              id: "introduction",
              label: EN.simulation_controls.introduction,
              content: introduction,
            },
            ...SECTION_LIST.map(({ key, summary, details }) => ({
              id: key,
              label: summary,
              content: details,
            })),
          ]}
        />
      ) : (
        <div className="controls">
          {SECTION_LIST.map(({ key, summary, details }) => (
            <Disclosure
              key={key}
              title={summary}
              open={expanded === key}
              onOpenChange={(open) => setExpanded(open ? key : null)}
            >
              {details}
            </Disclosure>
          ))}
          <h3 className="controls__title">
            {EN.simulation_controls.summary_title}
          </h3>
          {introduction}
        </div>
      )}
    </Panel>
  );
};
