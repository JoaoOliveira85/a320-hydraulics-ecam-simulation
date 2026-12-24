import { OverheadPanelProps } from "types";
import EN from "constants/EN.json";
import { buttonList, PtuList, ValveList } from "constants/controls";
import { Button, Group } from "components/ui";

const {
  overhead_panel: {
    instruments: { hydraulic_pumps, valves: valveText, ptus: ptuText },
  },
} = EN;

export const OverheadPanel: React.FC<OverheadPanelProps> = ({
  pumps,
  valves,
  ptus,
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
              pressed={pumps[operation]}
              onClick={() => handlePumpButton(operation)}
            >
              {label}
            </Button>
          ))}
        </div>
      </Group>

      <Group title={valveText.sub_title}>
        <div className="button-row">
          {ValveList.map(({ id, label, operation }) => (
            <Button
              key={id}
              id={id}
              pressed={valves[operation]}
              onClick={() => handleValveButton(operation)}
            >
              {label}
            </Button>
          ))}
        </div>
      </Group>

      <Group title={ptuText.sub_title}>
        <div className="button-row">
          {PtuList.map(({ id, label, operation }) => (
            <Button
              key={id}
              id={id}
              pressed={ptus[operation]}
              onClick={() => handlePtuButton(operation)}
            >
              {label}
            </Button>
          ))}
        </div>
      </Group>
    </>
  );
};
