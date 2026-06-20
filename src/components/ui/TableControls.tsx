import type { InputHTMLAttributes } from "react";

type SearchInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function SearchInput({ label, className = "", ...props }: SearchInputProps) {
  return (
    <div className="relative">
      {label && <label className="sr-only">{label}</label>}
      <span
        className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-text-secondary"
        aria-hidden="true"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      </span>
      <input
        type="search"
        className={`w-full rounded-lg border border-border bg-bg-primary/80 py-2.5 ps-10 pe-4 text-sm text-text-primary transition-colors placeholder:text-text-secondary/60 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20 ${className}`}
        {...props}
      />
    </div>
  );
}

type FilterDropdownProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
};

export function FilterDropdown({
  label,
  value,
  onChange,
  options,
}: FilterDropdownProps) {
  return (
    <div className="relative">
      <label htmlFor={`filter-${label}`} className="sr-only">
        {label}
      </label>
      <select
        id={`filter-${label}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-lg border border-border bg-bg-primary/80 py-2.5 ps-4 pe-10 text-sm text-text-primary transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <span
        className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-text-secondary"
        aria-hidden="true"
      >
        ▾
      </span>
    </div>
  );
}

type SortButtonProps = {
  label: string;
  active: boolean;
  direction: "asc" | "desc";
  onClick: () => void;
};

export function SortButton({ label, active, direction, onClick }: SortButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        active
          ? "border-accent/40 bg-accent/10 text-accent"
          : "border-border bg-bg-primary/60 text-text-secondary hover:border-accent/20 hover:text-text-primary"
      }`}
    >
      {label}
      {active && (
        <span aria-hidden="true">{direction === "asc" ? "↑" : "↓"}</span>
      )}
    </button>
  );
}
