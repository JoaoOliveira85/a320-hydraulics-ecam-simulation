import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import "@testing-library/jest-dom";
import { mockedUseMediaQuery } from "utils/testUtils";
import { setThemeChoice } from "hooks";
import EN from "constants/EN.json";
import { Shell } from "../Shell";

const renderShell = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Shell>content</Shell>
    </MemoryRouter>,
  );

const pageTheme = () => document.documentElement.dataset.theme;

describe("Shell", () => {
  beforeEach(() => {
    mockedUseMediaQuery.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    act(() => setThemeChoice("auto"));
  });

  describe("GIVEN no theme was chosen", () => {
    test.each([
      [false, "light"],
      [true, "dark"],
    ])("THEN it follows the system (dark: %s)", (prefersDark, expected) => {
      mockedUseMediaQuery.mockReturnValue(prefersDark);
      renderShell();
      expect(pageTheme()).toBe(expected);
    });
  });

  describe("WHEN I choose a theme", () => {
    test("THEN the page changes and the choice is kept", () => {
      mockedUseMediaQuery.mockReturnValue(true);
      renderShell();
      const select = screen.getByRole("combobox", {
        name: EN.shell.theme_label,
      });

      fireEvent.change(select, { target: { value: "contrast" } });
      expect(pageTheme()).toBe("contrast");
      expect(localStorage.getItem("a320:theme")).toBe("contrast");

      fireEvent.change(select, { target: { value: "auto" } });
      expect(pageTheme()).toBe("dark");
      expect(localStorage.getItem("a320:theme")).toBeNull();
    });

    test("THEN it still works when storage is blocked", () => {
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new Error("blocked");
      });
      renderShell();
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: "dark" },
      });
      expect(pageTheme()).toBe("dark");
    });
  });

  test("marks the current view", () => {
    renderShell("/cockpit");
    expect(
      screen.getByRole("link", { name: EN.shell.views.cockpit }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("link", { name: EN.shell.views.ecam }),
    ).not.toHaveAttribute("aria-current");
  });
});
