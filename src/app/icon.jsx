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
          fontSize: 14,
          background: "#09090B",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FAFAFA",
          borderRadius: "7px",
          fontWeight: 700,
          border: "1px solid #27272A",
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
