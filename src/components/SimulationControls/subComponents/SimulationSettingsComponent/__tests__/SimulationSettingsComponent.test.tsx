import { fireEvent, screen } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import { mockHydraulicContext, renderWithWrappers } from "utils/testUtils";
import { SimulationSettingsComponent } from "../SimulationSettingsComponent";
import "@testing-library/jest-dom";
import EN from "constants/EN.json";
import userEvent from "@testing-library/user-event";

const mockApplySettings = vi.fn();
const mockResetSettings = vi.fn();

describe("SimulationSettingsComponent", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mockHydraulicContext();
  });

  describe("GIVEN the component is rendered", () => {
    test("THEN it is rendered correctly", () => {
      const { asFragment } = renderWithWrappers(
        <SimulationSettingsComponent
          onApplySettings={mockApplySettings}
          onResetSettings={mockResetSettings}
        />,
      );
      expect(asFragment()).toMatchSnapshot();
    });

    test("THEN handleChange updates the state correctly", async () => {
      renderWithWrappers(
        <SimulationSettingsComponent
          onApplySettings={mockApplySettings}
          onResetSettings={mockResetSettings}
        />,
      );

      const input = screen.getByTestId("reservoireStartingLevels-green");

      expect(input).toBeInTheDocument();

      await userEvent.clear(input);
      await userEvent.type(input, "500");

      expect((input as HTMLInputElement).value).toBe("500");
    });

    test("THEN it says when changes are not applied yet", async () => {
      renderWithWrappers(
        <SimulationSettingsComponent
          onApplySettings={mockApplySettings}
          onResetSettings={mockResetSettings}
        />,
      );
      const status = screen.getByRole("status");
      expect(status).toBeEmptyDOMElement();

      await userEvent.type(
        screen.getByTestId("reservoireStartingLevels-green"),
        "1",
      );
      expect(status).toHaveTextContent(EN.simulation_controls.not_applied);

      await userEvent.click(screen.getByRole("button", { name: "Apply" }));
      expect(status).toBeEmptyDOMElement();
      expect(mockApplySettings).toHaveBeenCalledWith(
        expect.objectContaining({
          reservoireStartingLevels: { green: 35001, yellow: 4000, blue: 3000 },
        }),
      );
    });

    test("THEN a negative value is marked and explained", () => {
      renderWithWrappers(
        <SimulationSettingsComponent
          onApplySettings={mockApplySettings}
          onResetSettings={mockResetSettings}
        />,
      );
      const input = screen.getByTestId("reservoireLeakageRates-green");
      expect(input).toHaveAccessibleDescription("L/s");

      fireEvent.change(input, { target: { value: "-1" } });
      expect(input).toBeInvalid();
      expect(input).toHaveAccessibleDescription("L/s Enter 0 or more");
    });
  });
});
