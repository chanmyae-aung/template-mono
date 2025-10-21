"use client";

import { useEffect, useRef } from "react";
import { createColorStyleSheet } from "@/utils/createColorSheet.js";

export function useDynamicTheme(color: string) {
  const sheetRef = useRef<CSSStyleSheet | null>(null);

  useEffect(() => {
    if (!color) return;

    const sheet = createColorStyleSheet(color);

    // remove old one
    if (sheetRef.current && "adoptedStyleSheets" in document) {
      const currentSheets = document.adoptedStyleSheets.filter(
        (s) => s !== sheetRef.current
      );
      document.adoptedStyleSheets = currentSheets;
    }

    // inject new sheet
    if ("adoptedStyleSheets" in document) {
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      sheetRef.current = sheet;
    } else {
      // fallback for older browsers
      const doc = document as Document;
      const styleTag = doc.getElementById("dynamic-theme-style");
      if (styleTag) styleTag.remove();
      const style = doc.createElement("style");
      style.id = "dynamic-theme-style";
      style.textContent = sheet.cssRules?.toString?.() ?? "";
      doc.head.appendChild(style);
    }
  }, [color]);
}
