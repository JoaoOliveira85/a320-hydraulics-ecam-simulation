import { screen } from "@testing-library/react";
import { mockedUseMediaQuery, renderWithWrappers } from "utils/testUtils";
import { App } from "../App";
import "@testing-library/jest-dom";
import { describe, expect, beforeEach } from "vitest";
import EN from "constants/EN.json";

describe("App Component", () => {
  beforeEach(() => {
    mockedUseMediaQuery.mockReset();
  });

  describe("GIVEN the component is rendered", () => {
    test("THEN it gets rendered as expected", () => {
      const { asFragment } = renderWithWrappers(<App />);

      expect(asFragment()).toMatchSnapshot();
    });

    test("THEN the simulation controls are there", () => {
      renderWithWrappers(<App />);

      expect(
        screen.getByText(EN.simulation_controls.title),
      ).toBeInTheDocument();
    });
  });
});
