import type { CSSProperties, ReactNode } from "react";

/* Line icons on a 24px grid. Usage:
   <Icon name="calendar" size={24} strokeWidth={1.5} />
   Add more icons to PATHS as the site needs them. */

const PATHS: Record<string, ReactNode> = {
  calendar: (
    <>
      <rect pathLength={1} x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path pathLength={1} d="M8 3v4" />
      <path pathLength={1} d="M16 3v4" />
      <path pathLength={1} d="M3.5 10h17" />
      <rect pathLength={1} x="7" y="13" width="4" height="4" rx="1.4" />
    </>
  ),
};

export type IconName = keyof typeof PATHS;

export function Icon({
  name,
  size = 24,
  strokeWidth = 1.5,
  color = "currentColor",
  className,
  style,
  title,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
  title?: string;
}) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      data-icon={name}
      data-variant="outline"
    >
      {PATHS[name]}
    </svg>
  );
}
