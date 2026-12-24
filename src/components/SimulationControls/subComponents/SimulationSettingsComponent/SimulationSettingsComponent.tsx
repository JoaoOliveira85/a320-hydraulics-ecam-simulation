import { useState } from "react";
import { SimulationSettings, Color, TypesOfPumps } from "types";
import defaultSettings from "workers/simulationDefaultSettings.json";
import { Button, Group, NumberField } from "components/ui";
import EN from "constants/EN.json";
import "./SimulationSettingsComponent.scss";

type SimulationSettingsComponentProps = {
  onApplySettings: (setting: SimulationSettings) => void;
  onResetSettings: () => void;
};

export const SimulationSettingsComponent = ({
  onApplySettings,
  onResetSettings,
}: Readonly<SimulationSettingsComponentProps>) => {
  const [settings, setSettings] = useState(defaultSettings);
  const [appliedSettings, setAppliedSettings] = useState(defaultSettings);
  const isChanged =
    JSON.stringify(settings) !== JSON.stringify(appliedSettings);

  const handleChange =
    <K extends keyof SimulationSettings, S extends keyof SimulationSettings[K]>(
      category: K,
      key: S,
    ) =>
    (value: number) => {
      setSettings((prevSettings) => ({
        ...prevSettings,
        [category]: { ...prevSettings[category], [key]: value },
      }));
    };

  const applySettings = (nextSettings: typeof settings) => {
    setAppliedSettings(nextSettings);
    onApplySettings(nextSettings);
  };
  const resetSettings = () => {
    setSettings(defaultSettings);
    setAppliedSettings(defaultSettings);
    onResetSettings();
  };

  type SettingsConfig = {
    title: string;
    category: keyof SimulationSettings;
    fields: Partial<
      | Color
      | TypesOfPumps
      | { key: keyof SimulationSettings["other"]; label: string; unit?: string }
    >[];
    unit?: string;
  };

  const settingsConfig: SettingsConfig[] = [
    {
      title: "Reservoir Starting Levels",
      category: "reservoireStartingLevels",
      fields: ["green", "yellow", "blue"],
      unit: "L",
    },
    {
      title: "Reservoir Leakage Rates",
      category: "reservoireLeakageRates",
      fields: ["green", "yellow", "blue"],
      unit: "L/s",
    },
    {
      title: "Pump Max Flow Rates",
      category: "pumpMaxFlowRates",
      fields: [
        "engine1",
        "engine2",
        "blueElectricPump",
        "yellowElectricPump",
        "ramAirTurbine",
      ],
      unit: "PSI",
    },
    {
      title: "Other Settings",
      category: "other",
      fields: [
        { key: "hydraulicLineMaxPressure", label: "Line Max Pressure" },
        { key: "ptuThreshold", label: "PTU Threshold" },
        { key: "airTemperature", label: "Air Temperature", unit: "°C" },
        { key: "speed", label: "Speed", unit: "ms/step" },
      ],
    },
  ];

  return (
    <form>
      {settingsConfig.map((section) => (
        <Group key={section.category} title={section.title}>
          <div
            className={
              section.fields.length > 3
                ? "settings__fields settings__fields--wide"
                : "settings__fields"
            }
          >
            {section.fields.map((field) => {
              const { key, label, unit } =
                typeof field === "string"
                  ? { key: field, label: EN.names[field], unit: section.unit }
                  : field;
              const fieldKey =
                key as keyof SimulationSettings[typeof section.category];
              const value = settings[section.category][fieldKey];
              return (
                <NumberField
                  key={key}
                  data-testid={`${section.category}-${key}`}
                  label={label}
                  unit={unit}
                  min={0}
                  value={value}
                  error={
                    value < 0 && key !== "airTemperature"
                      ? EN.simulation_controls.negative_value
                      : undefined
                  }
                  onValueChange={handleChange(section.category, fieldKey)}
                />
              );
            })}
          </div>
        </Group>
      ))}

      <p className="settings__status" role="status">
        {isChanged && EN.simulation_controls.not_applied}
      </p>
      <div className="button-row">
        <Button variant="primary" onClick={() => applySettings(settings)}>
          Apply
        </Button>
        <Button onClick={resetSettings}>Reset</Button>
        <Button
          onClick={() => {
            const nextSettings = {
              ...settings,
              other: { ...settings.other, status: !settings.other.status },
            };
            setSettings(nextSettings);
            applySettings(nextSettings);
          }}
        >
          {settings.other.status ? "Pause" : "Resume"}
        </Button>
      </div>
    </form>
  );
};
