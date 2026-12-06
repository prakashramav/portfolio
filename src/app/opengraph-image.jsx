import { ImageResponse } from "next/og";

export const alt = "Prakash Ramavath | Software & Agentic AI Engineer";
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
          backgroundColor: "#09090B",
          padding: "72px",
          fontFamily: "sans-serif",
          color: "#FAFAFA",
          border: "1px solid #27272A",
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
              padding: "8px 16px",
              backgroundColor: "#111113",
              border: "1px solid #27272A",
              borderRadius: "9999px",
              fontSize: "16px",
              color: "#A1A1AA",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#22C55E",
              }}
            />
            OPEN TO INTERNSHIPS &amp; ENGINEERING OPPORTUNITIES
          </div>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#818CF8",
            }}
          >
            arjun-prakash.vercel.app
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#FAFAFA",
            }}
          >
            Prakash Ramavath
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#A1A1AA",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Software &amp; Agentic AI Engineer · B.Tech CSE (AI &amp; ML), Polaris School of Technology
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            width: "100%",
            borderTop: "1px solid #27272A",
            paddingTop: "28px",
          }}
        >
          {["LangGraph", "MCP", "FastAPI", "Next.js", "Docker", "PostgreSQL"].map((tech) => (
            <div
              key={tech}
              style={{
                padding: "8px 16px",
                backgroundColor: "#111113",
                border: "1px solid #27272A",
                borderRadius: "8px",
                color: "#FAFAFA",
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
