// One reusable label + control + error message, used by all three forms.
import { useId, useState, type ComponentProps } from "react";

const control =
  "mt-1 w-full rounded-xl border bg-white px-4 py-3 font-normal outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15";

type Shared = { label: string; error?: string };

export function Input({ label, error, type, ...props }: Shared & ComponentProps<"input">) {
  const id = useId(); // links the label to its input
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="text-sm font-semibold">
      <label htmlFor={id}>{label}</label>
      <div className="relative">
        <input
          {...props}
          id={id}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          className={`${control} ${isPassword ? "pr-16" : ""} ${error ? "border-brand" : "border-rose-200"}`}
        />
        {isPassword && (
          <button
            type="button" // so it does not submit the form
            onClick={() => setShow(!show)}
            aria-label={`${show ? "Hide" : "Show"} ${label.toLowerCase()}`}
            className="absolute bottom-0 right-0 top-1 cursor-pointer px-4 text-brand"
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && <span role="alert" className="mt-1 block text-brand-dark">{error}</span>}
    </div>
  );
}

export function Select({
  label,
  error,
  options,
  ...props
}: Shared & ComponentProps<"select"> & { options: string[] }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <select
        {...props}
        aria-invalid={!!error}
        className={`${control} ${error ? "border-brand" : "border-rose-200"}`}
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      {error && <span role="alert" className="mt-1 block text-brand-dark">{error}</span>}
    </label>
  );
}

export function SubmitButton({ children }: { children: string }) {
  return (
    <button className="w-full cursor-pointer rounded-xl bg-brand py-3 font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark">
      {children}
    </button>
  );
}