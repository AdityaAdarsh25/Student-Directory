"use client";
import { useId } from "react";
import { fieldStyles } from "./fieldStyles";

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
};

export default function Select({ label, error, className, id, children, ...rest }: Props) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className={className}>
      <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <select id={selectId} aria-invalid={!!error} className={fieldStyles(!!error)} {...rest}>
        {children}
      </select>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}