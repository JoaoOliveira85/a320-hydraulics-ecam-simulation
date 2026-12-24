import React from "react";
import { Colors, Pumps, TypesOfPumps, TypesOfValves, Valves } from "types";
import { Button, Group } from "components/ui";

interface FailureControlsProps {
  onTriggerPumpFailure: (pump: TypesOfPumps) => void;
  onTriggerValveFailure: (valve: TypesOfValves) => void;
  onTriggerLineLeak: (line: Colors) => void;
}

type Failure = {
  title: string;
  action: string;
  items: {
    label: string;
    id: Partial<TypesOfPumps> | TypesOfValves | Colors;
  }[];
};

const failureConfig: Failure[] = [
  {
    title: "Pump Failures",
    action: "onTriggerPumpFailure",
    items: [
      { label: "Eng 1", id: Pumps.engine1 },
      { label: "Eng 2", id: Pumps.engine2 },
      { label: "Eng 3", id: Pumps.blueElectricPump },
    ],
  },
  {
    title: "Valve Failures",
    action: "onTriggerValveFailure",
    items: [
      { label: "Eng 1", id: Valves.engine1 },
      { label: "Eng 2", id: Valves.engine2 },
    ],
  },
  {
    title: "Line Leaks",
    action: "onTriggerLineLeak",
    items: [
      { label: "Green", id: Colors.green },
      { label: "Yellow", id: Colors.yellow },
      { label: "Blue", id: Colors.blue },
    ],
  },
];

export const FailureControls: React.FC<FailureControlsProps> = ({
  onTriggerPumpFailure,
  onTriggerValveFailure,
  onTriggerLineLeak,
}) => {
  const renderFailureButtons = ({ title, action, items }: Failure) => (
    <Group key={title} title={title}>
      <div className="button-row">
        {items.map((item) => (
          <Button
            key={String(item.id)}
            data-testid={`button-${action}-${item.id}`}
            variant="danger"
            onClick={() => {
              if (action === "onTriggerPumpFailure")
                onTriggerPumpFailure(item.id as TypesOfPumps);
              if (action === "onTriggerValveFailure")
                onTriggerValveFailure(item.id as TypesOfValves);
              if (action === "onTriggerLineLeak")
                onTriggerLineLeak(item.id as Colors);
            }}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </Group>
  );

  return <>{failureConfig.map((config) => renderFailureButtons(config))}</>;
};
