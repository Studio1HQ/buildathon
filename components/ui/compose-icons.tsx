import type { CSSProperties, ReactNode } from "react";

/* Line icons on a 24px grid. Usage:
   <Icon name="calendar" size={24} strokeWidth={1.5} />
   Add more icons to PATHS as the site needs them. */

const PATHS: Record<string, ReactNode> = {
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M3.5 10h17" />
      <g fill="currentColor" stroke="none">
        <rect x="7" y="12.75" width="2.25" height="2.25" rx="0.6" />
        <rect x="10.875" y="12.75" width="2.25" height="2.25" rx="0.6" />
        <rect x="14.75" y="12.75" width="2.25" height="2.25" rx="0.6" />
        <rect x="7" y="16.25" width="2.25" height="2.25" rx="0.6" />
        <rect x="10.875" y="16.25" width="2.25" height="2.25" rx="0.6" />
      </g>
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
