import { ImageResponse } from "next/og";

export const alt = "Prakash Ramavath | Full-Stack Developer & Applied AI Builder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#14101C",
          padding: "72px",
          fontFamily: "sans-serif",
          color: "#F7F1FF",
          border: "1px solid #2F2642",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 18px",
              backgroundColor: "#1B1626",
              border: "1px solid #2F2642",
              borderRadius: "9999px",
              fontSize: "16px",
              color: "#C5B8DD",
            }}
          >
            B.Tech CSE (AI/ML) · Polaris School of Technology · Class of 2028
          </div>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#C7A8FF",
            }}
          >
            arjun-prakash.vercel.app
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.06,
              color: "#F7F1FF",
            }}
          >
            Full-stack developer. Applied AI builder.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#C5B8DD",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Prakash Ramavath — Nine interactive full-stack, applied AI, agentic, and frontend engineering projects.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            width: "100%",
            borderTop: "1px solid #2F2642",
            paddingTop: "28px",
          }}
        >
          {["Next.js", "FastAPI", "LangGraph", "Express", "PostgreSQL", "MongoDB"].map((tech) => (
            <div
              key={tech}
              style={{
                padding: "8px 16px",
                backgroundColor: "#1B1626",
                border: "1px solid #2F2642",
                borderRadius: "10px",
                color: "#F7F1FF",
                fontSize: "16px",
                fontWeight: 500,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
