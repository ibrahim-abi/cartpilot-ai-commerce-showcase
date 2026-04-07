import { useId } from "react";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showTagline?: boolean;
};

export function Logo({ className, showTagline = true }: LogoProps) {
  const gradientId = useId();

  return (
    <span className={cn("brand-lockup", className)}>
      <svg className="brand-logo" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f07a3b" />
            <stop offset="1" stopColor="#2c6e62" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="68" height="68" rx="20" fill={`url(#${gradientId})`} />
        <path
          d="M23 29h29l-3.2 16.8a7 7 0 0 1-6.9 5.7H30.8a7 7 0 0 1-6.9-5.8L20.8 28h-4.3"
          fill="none"
          stroke="#fff7ee"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="5"
        />
        <circle cx="33" cy="58" r="4.3" fill="#fff7ee" />
        <circle cx="51" cy="58" r="4.3" fill="#fff7ee" />
        <path
          d="M39 23c0-4.1 3.3-7.4 7.4-7.4 4.5 0 7.8 4 7.3 8.4-.5 4.1-3.8 7-7.3 8.8"
          fill="none"
          stroke="#fff7ee"
          strokeLinecap="round"
          strokeWidth="5"
        />
      </svg>
      <span className="brand-text">
        <strong>CartPilot AI</strong>
        {showTagline ? <small>AI Commerce Intelligence</small> : null}
      </span>
    </span>
  );
}
