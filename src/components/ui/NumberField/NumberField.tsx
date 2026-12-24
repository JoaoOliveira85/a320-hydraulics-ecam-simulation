import { ComponentPropsWithoutRef, ReactNode, useId } from "react";
import "./NumberField.scss";

type NumberFieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "onChange" | "id" | "className"
> & {
  label: ReactNode;
  value: number;
  onValueChange: (value: number) => void;
  /** Shown after the number and read out with it. */
  unit?: string;
  /** Says what to do about the value. The parent decides when there is one. */
  error?: string;
};

export const NumberField = ({
  label,
  value,
  onValueChange,
  unit,
  error,
  ...props
}: NumberFieldProps) => {
  const id = useId();
  const describedBy = [unit && `${id}-unit`, error && `${id}-error`]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="tk-field">
      <label htmlFor={id}>{label}</label>
      <div className="tk-field__control">
        <input
          {...props}
          id={id}
          type="number"
          className="tk-input"
          value={value}
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? true : undefined}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (Number.isFinite(next)) onValueChange(next);
          }}
        />
        {unit && (
          <span className="tk-field__unit" id={`${id}-unit`}>
            {unit}
          </span>
        )}
      </div>
      {error && (
        <p className="tk-field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};
