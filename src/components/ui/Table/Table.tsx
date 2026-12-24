import { ReactNode, useEffect, useId, useRef, useState } from "react";
import "./Table.scss";

type TableProps = {
  caption: ReactNode;
  /** Plain rows and cells. Give number cells the class "tk-num". */
  children: ReactNode;
};

/**
 * A table whose columns never move when a value changes. It is not a live
 * region: values that change many times a second would flood a screen reader.
 */
export const Table = ({ caption, children }: TableProps) => {
  const captionId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  // A table that scrolls needs a tab stop, and one that fits must not have it.
  useEffect(() => {
    const element = wrapper.current;
    if (!element || !("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(() =>
      setScrolls(element.scrollWidth > element.clientWidth),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapper}
      className="tk-tablewrap"
      {...(scrolls && {
        role: "region",
        "aria-labelledby": captionId,
        tabIndex: 0,
      })}
    >
      <table className="tk-table">
        <caption id={captionId}>{caption}</caption>
        {children}
      </table>
    </div>
  );
};
