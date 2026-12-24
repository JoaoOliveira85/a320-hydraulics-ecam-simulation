import { ComponentPropsWithoutRef } from "react";
import "./Button.scss";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "default" | "primary" | "danger";
};

export const Button = ({
  variant = "default",
  type = "button",
  className = "",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={`tk-btn tk-btn--${variant} ${className}`.trim()}
    {...props}
  />
);
