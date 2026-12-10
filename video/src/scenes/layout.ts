import type { CSSProperties } from "react";

const left: CSSProperties & { left: number } = {
  position: "absolute",
  left: 150,
  top: 214,
  width: 960,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
};

const right: CSSProperties = {
  position: "absolute",
  left: 1080,
  right: 80,
  top: 0,
  bottom: 0,
  display: "flex",
  justifyContent: "center",
};

export const LAYOUT = { left, right };
