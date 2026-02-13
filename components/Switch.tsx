"use client";

type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  id?: string;
};

export default function Switch({ checked, onChange, label, id }: SwitchProps) {
  const uid = id ?? `switch-${label.replace(/\s/g, "-").toLowerCase()}`;
  return (
    <label
      htmlFor={uid}
      className="flex cursor-pointer items-center gap-3"
    >
      <span className="relative inline-flex h-6 w-10 shrink-0 rounded-full bg-surface-border transition-colors focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 has-[:checked]:bg-accent">
        <input
          id={uid}
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <span
          className={`pointer-events-none inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow-sm transition-transform ml-0.5 ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </span>
      <span className="text-sm text-charcoal">{label}</span>
    </label>
  );
}
