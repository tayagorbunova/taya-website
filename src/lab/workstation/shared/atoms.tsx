import type { ReactNode } from "react";

// The design-system pieces of the sketch. Each carries data-ds so a version can light them all up.

export function Scribble({ width, thick }: { width: number | string; thick?: boolean }) {
  return (
    <span
      className="wsk-scribble"
      data-thick={thick || undefined}
      style={{ width }}
      aria-hidden="true"
    />
  );
}

export function Button({
  children,
  primary,
  onClick,
  disabled,
}: {
  children: ReactNode;
  primary?: boolean;
  onClick?: (() => void) | undefined;
  disabled?: boolean | undefined;
}) {
  return (
    <button
      type="button"
      className="wsk-button"
      data-ds
      data-primary={primary || undefined}
      onClick={onClick}
      disabled={disabled}
      tabIndex={onClick ? undefined : -1}
    >
      {children}
    </button>
  );
}

export function Badge({ children, tone }: { children: ReactNode; tone?: "accent" | "quiet" }) {
  return (
    <span className="wsk-badge" data-ds data-tone={tone}>
      {children}
    </span>
  );
}

export function Checkbox({ checked, busy }: { checked: boolean; busy?: boolean | undefined }) {
  return (
    <span
      className="wsk-checkbox"
      data-ds
      data-checked={checked || undefined}
      data-busy={busy || undefined}
      aria-hidden="true"
    />
  );
}

export function Toggle({ on, onClick }: { on: boolean; onClick?: (() => void) | undefined }) {
  return (
    <button
      type="button"
      className="wsk-toggle"
      data-ds
      data-on={on || undefined}
      onClick={onClick}
      tabIndex={onClick ? undefined : -1}
      aria-pressed={on}
    >
      <span />
    </button>
  );
}

export function Avatar({ initials, size = 32 }: { initials: string; size?: number }) {
  return (
    <span
      className="wsk-avatar"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="wsk-field">
      <span className="wsk-field__label">{label}</span>
      <span className="wsk-field__value">{children}</span>
    </div>
  );
}
