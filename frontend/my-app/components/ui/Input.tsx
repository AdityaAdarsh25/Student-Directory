"use client";
import { useId } from "react";
import { fieldStyles } from "./fieldStyles";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
};

export default function Input({ label, error, hint, className, id, ...rest }: Props) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;

  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error || hint ? msgId : undefined}
        className={fieldStyles(!!error)}
        {...rest}
      />
      {(error || hint) && (
        <p id={msgId} className={`mt-1.5 text-xs ${error ? "text-red-600" : "text-muted"}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}