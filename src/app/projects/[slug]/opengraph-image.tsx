import { ImageResponse } from "next/og";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/site";

// Share card for each case study, built once at build time.
export const alt = "Project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.id }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.id === slug);
  const title = project?.title ?? siteConfig.name;
  const stack = project?.techStack.slice(0, 4) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#090d16",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16,185,129,0.35), transparent 45%), radial-gradient(circle at 10% 90%, rgba(6,182,212,0.25), transparent 40%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              padding: "8px 20px",
              borderRadius: 999,
              background: "rgba(16,185,129,0.15)",
              border: "1px solid rgba(16,185,129,0.4)",
              color: "#34d399",
              letterSpacing: 2,
            }}
          >
            CASE STUDY
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#94a3b8" }}>{project?.category}</div>
        </div>

        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
          {title}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  fontSize: 24,
                  padding: "8px 20px",
                  borderRadius: 999,
                  border: "1px solid rgba(148,163,184,0.35)",
                  color: "#cbd5e1",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#94a3b8" }}>{siteConfig.name}</div>
        </div>
      </div>
    ),
    size
  );
}
