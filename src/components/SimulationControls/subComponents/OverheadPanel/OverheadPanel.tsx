import { OverheadPanelProps } from "types";
import EN from "constants/EN.json";
import { buttonList, PtuList, ValveList } from "constants/controls";
import { Button, Group } from "components/ui";

const {
  overhead_panel: {
    instruments: { hydraulic_pumps, valves, ptus },
  },
} = EN;

export const OverheadPanel: React.FC<OverheadPanelProps> = ({
  handlePumpButton,
  handleValveButton,
  handlePtuButton,
}) => {
  return (
    <>
      <Group title={hydraulic_pumps.sub_title}>
        <div className="button-row">
          {buttonList.map(({ id, label, operation }) => (
            <Button
              key={id}
              id={id}
              onClick={() => handlePumpButton(operation)}
            >
              {label}
            </Button>
          ))}
        </div>
      </Group>

      <Group title={valves.sub_title}>
        <div className="button-row">
          {ValveList.map(({ id, label, operation }) => (
            <Button
              key={id}
              id={id}
              onClick={() => handleValveButton(operation)}
            >
              {label}
            </Button>
          ))}
        </div>
      </Group>

      <Group title={ptus.sub_title}>
        <div className="button-row">
          {PtuList.map(({ id, label, operation }) => (
            <Button key={id} id={id} onClick={() => handlePtuButton(operation)}>
              {label}
            </Button>
          ))}
        </div>
      </Group>
    </>
  );
};
