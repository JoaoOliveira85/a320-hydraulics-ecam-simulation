import { ReactNode, useId } from "react";
import "./Panel.scss";

type PanelProps = {
  title: ReactNode;
  children: ReactNode;
};

/** A raised surface with a title strip. */
export const Panel = ({ title, children }: PanelProps) => {
  const titleId = useId();
  return (
    <section className="tk-panel" aria-labelledby={titleId}>
      <h2 className="tk-panel__title" id={titleId}>
        {title}
      </h2>
      <div className="tk-panel__body">{children}</div>
    </section>
  );
};
