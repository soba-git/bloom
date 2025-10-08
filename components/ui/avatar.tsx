"use client";

import * as React from "react";

type AvatarProps = React.HTMLAttributes<HTMLDivElement> & {
  src?: string | null;
  alt?: string;
  fallback?: string;
  size?: number;
};

export function Avatar({ src, alt = "", fallback, size = 64, className = "", ...props }: AvatarProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-100 text-gray-600 ${className}`}
      style={{ width: size, height: size }}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span className="text-sm font-medium">
          {fallback?.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}


