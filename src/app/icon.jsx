import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 13,
          background: "#14101C",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#C7A8FF",
          borderRadius: "8px",
          fontWeight: 700,
          border: "1px solid #3A2C54",
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        PR
      </div>
    ),
    { ...size }
  );
}
