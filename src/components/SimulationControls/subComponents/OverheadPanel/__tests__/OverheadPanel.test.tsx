import { screen, fireEvent } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import { renderWithWrappers } from "utils/testUtils";
import { OverheadPanel } from "../OverheadPanel";
import "@testing-library/jest-dom";

import EN from "constants/EN.json";

const mockHandlePumpButton = vi.fn();
const mockHandlePtuButton = vi.fn();
const mockHandleValveButton = vi.fn();

const states = {
  pumps: {
    engine1: true,
    engine2: false,
    ramAirTurbine: false,
    blueElectricPump: true,
    yellowElectricPump: false,
  },
  valves: { engine1: true, engine2: false },
  ptus: { powerTransferUnit: true },
};

describe("OverheadPanel", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });
  describe("GIVEN the component is rendered", () => {
    test("THEN it is rendered correctly", () => {
      const { asFragment } = renderWithWrappers(
        <OverheadPanel
          {...states}
          handlePumpButton={mockHandlePumpButton}
          handlePtuButton={mockHandlePtuButton}
          handleValveButton={mockHandleValveButton}
        />,
      );
      expect(asFragment()).toMatchSnapshot();
    });
  });
  beforeEach(() => {
    renderWithWrappers(
      <OverheadPanel
        {...states}
        handlePumpButton={mockHandlePumpButton}
        handlePtuButton={mockHandlePtuButton}
        handleValveButton={mockHandleValveButton}
      />,
    );
  });
  describe('GIVEN I open the "Overhead Panel" section', () => {
    describe("WHEN I press a pump button", () => {
      test("THEN the the action is dispatched", () => {
        const enginePumpButton = screen.getByRole("button", {
          name: EN.overhead_panel.instruments.hydraulic_pumps["eng1-pump"],
        });

        fireEvent.click(enginePumpButton);

        expect(mockHandlePumpButton).toHaveBeenCalled();
      });
    });
    describe("WHEN I press a Valve button", () => {
      test("THEN the the action is dispatched", () => {
        const valveButton = screen.getByRole("button", {
          name: EN.overhead_panel.instruments.valves["eng1-valve"],
        });

        fireEvent.click(valveButton);

        expect(mockHandleValveButton).toHaveBeenCalled();
      });
    });
    describe("WHEN I press a PTU button", () => {
      test("THEN the the action is dispatched", () => {
        const ptuButton = screen.getByRole("button", {
          name: EN.overhead_panel.instruments.hydraulic_pumps["ptu-auto"],
        });

        fireEvent.click(ptuButton);

        expect(mockHandlePtuButton).toHaveBeenCalled();
      });
    });
    test.each([
      ["ENG 1 Pump", true],
      ["ENG 2 Pump", false],
      ["RAM MAN", false],
      ["Blue Pump", true],
      ["Y Elec Pump", false],
      ["ENG 1 Valve", true],
      ["ENG 2 Valve", false],
      ["PTU (auto)", true],
    ])("THEN %s says whether it is on: %s", (name, pressed) => {
      expect(screen.getByRole("button", { name, pressed })).toBeInTheDocument();
    });
  });
});
