import { KeyboardEvent, ReactNode, useId, useRef, useState } from "react";
import "./Tabs.scss";

export type TabItem = {
  id: string;
  label: ReactNode;
  content: ReactNode;
};

type TabsProps = {
  /** Names the set of tabs for assistive technology. */
  label: string;
  items: TabItem[];
  /** Controlled by the parent. Leave out to let the component keep it. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
};

/** Tabs that select as the arrow keys move. Every panel stays mounted, so it keeps its state. */
export const Tabs = ({
  label,
  items,
  value,
  defaultValue = items[0]?.id,
  onValueChange,
}: TabsProps) => {
  const baseId = useId();
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const [ownValue, setOwnValue] = useState(defaultValue);
  const selected = value ?? ownValue;

  const select = (id: string) => {
    setOwnValue(id);
    onValueChange?.(id);
    buttons.current[id]?.scrollIntoView?.({
      block: "nearest",
      inline: "nearest",
    });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    const current = items.findIndex((item) => item.id === selected);
    const next = {
      ArrowRight: (current + 1) % items.length,
      ArrowLeft: (current - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    buttons.current[items[next].id]?.focus();
    select(items[next].id);
  };

  return (
    <div>
      <div
        className="tk-tabs"
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
      >
        {items.map(({ id, label }) => (
          <button
            key={id}
            ref={(element) => {
              buttons.current[id] = element;
            }}
            type="button"
            role="tab"
            className="tk-tab"
            id={`${baseId}-tab-${id}`}
            aria-selected={id === selected}
            aria-controls={`${baseId}-panel-${id}`}
            tabIndex={id === selected ? 0 : -1}
            onClick={() => select(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {items.map(({ id, content }) => (
        <div
          key={id}
          role="tabpanel"
          className="tk-tabpanel"
          id={`${baseId}-panel-${id}`}
          aria-labelledby={`${baseId}-tab-${id}`}
          tabIndex={0}
          hidden={id !== selected}
        >
          {content}
        </div>
      ))}
    </div>
  );
};
