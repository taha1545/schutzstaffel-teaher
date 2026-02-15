"use client"

import * as React from "react";
import { useTheme } from "@/app/providers";

function Logo({ size = 600, color, ...props }) {
    const { theme, mounted } = useTheme();
    
    // Determine color based on theme if not explicitly provided
    const logoColor = color || (theme === "dark" ? "white" : "#0f172a");
    
    // Don't render until client-side to avoid hydration mismatch
    if (!mounted) return null;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="-21.25 -21.25 42.5 42.5"
            {...props}
        >
            <path
                d="M-12,-15V0H12V15 M-15,12H0V-12H15"
                transform="rotate(45)"
                fill="none"
                stroke={logoColor}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default Logo;