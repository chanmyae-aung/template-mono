"use client";
import React, { useEffect } from "react";

export const ThemeWrapper = ({
  primaryColor,
  children,
}: {
  primaryColor: string;
  children: React.ReactNode;
}) => {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-theme-primary", primaryColor);
  }, [primaryColor]);

  return <>{children}</>;
};

// import chroma from "chroma-js";

// // ThemeWrapper.tsx
// export const ThemeWrapper = ({
//   primaryColor,
//   children,
// }: {
//   primaryColor: string;
//   children: React.ReactNode;
// }) => {
//   const shades = chroma
//     .scale(["white", primaryColor, "black"])
//     .mode("lab")
//     .colors(9);

//   const style: Record<string, string> = {};
//   shades.forEach((color, i) => {
//     style[`--color-theme-primary-${(i + 1) * 100}`] = color;
//   });

//   return <div style={style}>{children}</div>;
// };
