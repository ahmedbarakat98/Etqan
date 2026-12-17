import type { CSSProperties } from "react";

// Map-legend palette: each item in a list gets the next layer colour.
export const ACCENTS = ["#38bdf8", "#2dd4bf", "#a3e635", "#fbbf24", "#fb7185", "#a78bfa"];

export const accent = (index: number) =>
  ({ "--accent": ACCENTS[index % ACCENTS.length] }) as CSSProperties;
