import { screen } from "@testing-library/react";
import {
  mockDefaultHydraulicContext,
  mockHydraulicContext,
  renderWithWrappers,
} from "utils/testUtils";
import { RealTimeData } from "../RealTimeData";

describe("RealTimeData", () => {
  describe("GIVEN the component is rendered", () => {
    test("THEN it's rendered as expected", () => {
      const { asFragment } = renderWithWrappers(<RealTimeData />);
      expect(asFragment()).toMatchSnapshot();
    });
  });
  describe("GIVEN the engine data changes", () => {
    test("THEN the engine data is updated", () => {
      const newContext = { ...mockDefaultHydraulicContext };
      newContext.pumps.engine1 = false;

      mockHydraulicContext(newContext);
      renderWithWrappers(<RealTimeData />);

      const engine1 = screen.getByTestId("realTimeData-pump_status-engine1");
      expect(engine1).toHaveTextContent("Inactive");
    });
  });
  describe("GIVEN the valve data changes", () => {
    test("THEN the valve data is updated", () => {
      const newContext = { ...mockDefaultHydraulicContext };
      newContext.valves.engine1 = false;
      mockHydraulicContext(newContext);

      renderWithWrappers(<RealTimeData />);

      const engine1 = screen.getByTestId("realTimeData-valve_status-engine1");
      expect(engine1).toHaveTextContent("Closed");
    });
  });
  describe("GIVEN a value changes", () => {
    test("THEN only a change of state is announced", () => {
      const context = {
        ...mockDefaultHydraulicContext,
        reservoires: { green: 50, blue: 50, yellow: 50 },
      };
      mockHydraulicContext(context);
      const { rerender } = renderWithWrappers(<RealTimeData />);
      const status = () => screen.getByRole("status").textContent;
      const before = status();

      mockHydraulicContext({
        ...context,
        reservoires: { green: 49.5, blue: 50, yellow: 50 },
      });
      rerender(<RealTimeData />);
      expect(
        screen.getByTestId("realTimeData-reservoir_levels_%-green"),
      ).toHaveTextContent("49.50");
      expect(status()).toBe(before);

      mockHydraulicContext({
        ...context,
        reservoires: { green: 19.9, blue: 50, yellow: 50 },
      });
      rerender(<RealTimeData />);
      expect(status()).toBe("Reservoir below 20 %: Green");
    });
  });
});
