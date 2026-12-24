import { ReactNode } from "react";
import "./Group.scss";

type GroupProps = {
  title: ReactNode;
  children: ReactNode;
};

/** A titled set of fields or buttons. The title is read out with each of them. */
export const Group = ({ title, children }: GroupProps) => (
  <fieldset className="tk-group">
    <legend className="tk-group__title">{title}</legend>
    {children}
  </fieldset>
);
