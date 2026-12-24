import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test, vi } from "vitest";
import "@testing-library/jest-dom";
import { Disclosure, Table, Tabs } from "..";

const items = ["One", "Two", "Three"].map((label) => ({
  id: label.toLowerCase(),
  label,
  content: `${label} content`,
}));
const tab = (name: string) => screen.getByRole("tab", { name });

describe("Tabs", () => {
  test("shows the first panel, and names it after its tab", () => {
    render(<Tabs label="Set" items={items} />);
    expect(screen.getByRole("tablist", { name: "Set" })).toBeInTheDocument();
    expect(screen.getByRole("tabpanel", { name: "One" })).toHaveTextContent(
      "One content",
    );
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
  });

  test("is one tab stop, and the arrow keys, Home and End move the selection", async () => {
    render(<Tabs label="Set" items={items} />);
    await userEvent.tab();
    expect(tab("One")).toHaveFocus();

    for (const [key, name] of [
      ["{ArrowRight}", "Two"],
      ["{End}", "Three"],
      ["{ArrowRight}", "One"],
      ["{ArrowLeft}", "Three"],
      ["{Home}", "One"],
    ]) {
      await userEvent.keyboard(key);
      expect(tab(name)).toHaveFocus();
      expect(tab(name)).toHaveAttribute("aria-selected", "true");
    }

    await userEvent.tab();
    expect(screen.getByRole("tabpanel", { name: "One" })).toHaveFocus();
  });

  test("keeps what was typed in a panel that is hidden", async () => {
    render(
      <Tabs
        label="Set"
        items={[{ id: "form", label: "Form", content: <input /> }, items[0]]}
      />,
    );
    await userEvent.type(screen.getByRole("textbox"), "42");
    await userEvent.click(tab("One"));
    await userEvent.click(tab("Form"));
    expect(screen.getByRole("textbox")).toHaveValue("42");
  });

  test("leaves the choice to the parent when it is given a value", () => {
    const onValueChange = vi.fn();
    render(
      <Tabs
        label="Set"
        items={items}
        value="one"
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(tab("Two"));
    expect(onValueChange).toHaveBeenCalledWith("two");
    expect(tab("One")).toHaveAttribute("aria-selected", "true");
  });
});

describe("Disclosure", () => {
  test("opens and closes by itself, inside a heading", async () => {
    render(<Disclosure title="More">Details</Disclosure>);
    const button = screen.getByRole("button", { name: "More" });
    expect(screen.getByRole("heading", { name: "More" })).toContainElement(
      button,
    );
    expect(screen.getByText("Details")).not.toBeVisible();

    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Details")).toBeVisible();
    expect(button).toHaveAttribute(
      "aria-controls",
      screen.getByText("Details").id,
    );
  });

  test("leaves the state to the parent when it is given one", () => {
    const onOpenChange = vi.fn();
    render(
      <Disclosure title="More" open={false} onOpenChange={onOpenChange}>
        Details
      </Disclosure>,
    );
    const button = screen.getByRole("button", { name: "More" });
    fireEvent.click(button);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Table", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  test("is a tab stop only while it scrolls", () => {
    let measure = () => {};
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          measure = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(300);
    const contentWidth = vi
      .spyOn(Element.prototype, "scrollWidth", "get")
      .mockReturnValue(300);
    render(
      <Table caption="Pressures">
        <tbody />
      </Table>,
    );

    act(() => measure());
    expect(screen.queryByRole("region")).not.toBeInTheDocument();

    contentWidth.mockReturnValue(500);
    act(() => measure());
    expect(screen.getByRole("region", { name: "Pressures" })).toHaveAttribute(
      "tabindex",
      "0",
    );

    contentWidth.mockReturnValue(300);
    act(() => measure());
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });
});
