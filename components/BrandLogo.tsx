import React from "react";

interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = "h-9 w-9" }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#C2410C" />
      <path
        d="M11 10.5C11 9.11929 12.1193 8 13.5 8H24.5L30 13.5V29.5C30 30.8807 28.8807 32 27.5 32H13.5C12.1193 32 11 30.8807 11 29.5V10.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M24.5 8L30 13.5H26C25.1716 13.5 24.5 12.8284 24.5 12V8Z"
        fill="#FED7AA"
      />
      <rect x="14.5" y="13" width="6.5" height="2.4" rx="1.2" fill="#C2410C" />
      <rect x="14.5" y="18" width="11" height="2.2" rx="1.1" fill="#94A3B8" />
      <rect x="14.5" y="22.5" width="7.5" height="2.2" rx="1.1" fill="#CBD5E1" />
      <circle
        cx="28"
        cy="28"
        r="8"
        fill="#059669"
        stroke="#C2410C"
        strokeWidth="2"
      />
      <path
        d="M24.7 28.2L26.9 30.4L31.5 25.8"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
