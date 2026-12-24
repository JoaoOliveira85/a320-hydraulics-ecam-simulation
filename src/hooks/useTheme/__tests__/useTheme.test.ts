import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import indexHtml from "../../../../index.html?raw";

// The script in index.html sets the theme before React loads, so both have to agree.
const firstTheme = () => {
  const script = new DOMParser()
    .parseFromString(indexHtml, "text/html")
    .getElementById("first-theme")!.textContent!;
  new Function(script)();
  return document.documentElement.dataset.theme;
};

describe("useTheme", () => {
  afterEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  test.each(
    [null, "auto", "light", "dark", "contrast", "nonsense"].flatMap((kept) => [
      { kept, prefersDark: false },
      { kept, prefersDark: true },
    ]),
  )("matches the first paint: %o", async ({ kept, prefersDark }) => {
    if (kept) localStorage.setItem("a320:theme", kept);
    vi.stubGlobal("matchMedia", () => ({
      matches: prefersDark,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const { useTheme } = await import("../useTheme");
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe(firstTheme());
  });

  test("auto follows the system when it changes", async () => {
    const system = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal("matchMedia", () => system);
    const { useTheme } = await import("../useTheme");
    const { result } = renderHook(() => useTheme());
    expect(result.current).toEqual({ choice: "auto", theme: "light" });

    act(() => {
      system.matches = true;
      system.dispatchEvent(new Event("change"));
    });
    expect(result.current).toEqual({ choice: "auto", theme: "dark" });
  });
});
