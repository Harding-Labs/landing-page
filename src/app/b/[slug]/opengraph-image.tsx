import { ImageResponse } from "next/og";
import { loadBlueprint } from "@/lib/thirty/blueprints";

export const alt = "Agent blueprint by Harding Labs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 300;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bp = await loadBlueprint(slug).catch(() => null);
  const company = bp?.company.name ?? "Agent blueprint";
  const agents = bp?.blueprint.agents.map((a) => a.name).slice(0, 5) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(ellipse 70% 60% at 75% 25%, rgba(45,212,191,0.18), #070a09 70%)",
          backgroundColor: "#070a09",
          color: "#f2f5f4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#5eead4" }}>
            Agent blueprint for
          </div>
          <div style={{ fontSize: 84, fontWeight: 700, marginTop: 12, lineHeight: 1.05 }}>{company}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
          {agents.map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                fontSize: 28,
                padding: "10px 18px",
                borderRadius: 12,
                border: "1px solid rgba(45,212,191,0.45)",
                background: "rgba(10,14,13,0.9)",
              }}
            >
              {name}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#93a8a2" }}>
          <span>Custom AI agents that take repetitive work off your team.</span>
          <span style={{ letterSpacing: 4, color: "#f2f5f4" }}>HARDING LABS</span>
        </div>
      </div>
    ),
    size,
  );
}
