"use client";

import * as React from "react";
import Link from "next/link";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "pro"
  | "outline"
  | "secondaryOutline"
  | "ghost"
  | "destructive";
type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

function getVariantClasses(variant: ButtonVariant): string {
  switch (variant) {
    case "secondary":
      return "border border-green-500 text-green-600 bg-white hover:bg-green-50";
    case "pro":
      return "bg-gradient-to-r from-green-400 to-emerald-600 text-white shadow-lg hover:from-green-500 hover:to-emerald-700";
    case "outline":
      return "border border-gray-300 text-gray-700 bg-white hover:bg-gray-50";
    case "secondaryOutline":
      return "border border-green-500 text-green-500 bg-white hover:bg-green-50";
    case "ghost":
      return "bg-transparent text-gray-700 hover:bg-gray-100";
    case "destructive":
      return "bg-red-500 text-white hover:bg-red-600";
    case "primary":
    default:
      return "bg-green-500 text-white hover:bg-green-600";
  }
}

function getSizeClasses(size: ButtonSize): string {
  switch (size) {
    case "sm":
      return "h-9 px-3 text-sm";
    case "lg":
      return "h-12 px-6 text-base";
    case "icon":
      return "h-10 w-10 p-0 text-base"; // perfect for emoji/icons
    case "md":
    default:
      return "h-10 px-4 text-sm";
  }
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", href, variant = "primary", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white";

    const composed = `${base} ${getVariantClasses(variant)} ${getSizeClasses(size)} ${className}`;

    if (href) {
      return (
        <Link href={href} className={composed}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={composed} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
