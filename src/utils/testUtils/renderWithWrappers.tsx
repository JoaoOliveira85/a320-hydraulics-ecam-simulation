import { ReactElement } from "react";
import { render, RenderOptions } from "@testing-library/react";
import { HydraulicContextProvider } from "context";

export const renderWithWrappers = (
  children: ReactElement,
  options?: RenderOptions,
) => {
  const mockInitialState = {
    pressures: {
      green: 3000,
      blue: 3000,
      yellow: 3000,
    },
    pumps: {
      engine1: false,
      engine2: false,
      blueElectricPump: false,
      powerTransferUnit: false,
      ramAirTurbine: false,
      yellowElectricPump: false,
    },
    valves: {
      engine1: true,
      engine2: true,
    },
  };

  return render(
    <HydraulicContextProvider initialState={mockInitialState}>
      {children}
    </HydraulicContextProvider>,
    options,
  );
};
