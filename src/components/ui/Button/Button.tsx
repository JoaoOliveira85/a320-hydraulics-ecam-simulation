import { ComponentPropsWithoutRef } from "react";
import "./Button.scss";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "default" | "primary" | "danger";
  /** For a button that switches something on and off: says which it is. */
  pressed?: boolean;
};

export const Button = ({
  variant = "default",
  pressed,
  type = "button",
  className = "",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    aria-pressed={pressed}
    className={`tk-btn tk-btn--${variant} ${className}`.trim()}
    {...props}
  />
);
