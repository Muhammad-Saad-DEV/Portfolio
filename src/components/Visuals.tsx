import type { DemoSite, Project } from "@/data/site";

// Placeholder "screenshots" drawn in CSS. Replace with real images (next/image) when you have them.

function Window({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="win" style={style}>
      <div className="bar"><i /><i /><i /></div>
      {children}
    </div>
  );
}

export function ProjectVisual({ kind, caption }: { kind: Project["visual"]; caption?: string }) {
  return (
    <div className="shot" aria-hidden="true">
      <Window>
        {kind === "marketplace" && (
          <div style={{ display: "flex", gap: 10, padding: 12 }}>
            <div style={{ flex: 1 }}>
              <div className="sk" style={{ width: "60%", margin: "0 0 10px" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} style={{ height: 58, borderRadius: 6, background: "#1f2736" }} />
                ))}
              </div>
            </div>
            <div style={{ width: "34%" }}>
              <div className="sk" style={{ margin: "0 0 8px" }} />
              <div className="sk" style={{ margin: "0 0 8px", width: "70%" }} />
              <div style={{ height: 90, borderRadius: 6, background: "rgba(var(--accent-rgb),.12)", border: "1px solid rgba(var(--accent-rgb),.25)" }} />
            </div>
          </div>
        )}
        {kind === "chat" && (
          <div style={{ display: "flex", height: "100%" }}>
            <div style={{ width: "30%", borderRight: "1px solid var(--line)" }}>
              <div className="sk" /><div className="sk" style={{ width: "60%" }} /><div className="sk" style={{ width: "75%" }} />
            </div>
            <div style={{ flex: 1, padding: "6px 0" }}>
              <div className="sk" style={{ width: "45%", height: 14, borderRadius: 8 }} />
              <div className="sk" style={{ width: "55%", height: 14, borderRadius: 8, marginLeft: "auto", background: "rgba(var(--accent-rgb),.3)" }} />
              <div className="sk" style={{ width: "40%", height: 14, borderRadius: 8 }} />
            </div>
          </div>
        )}
        {kind === "graph" && (
          <svg viewBox="0 0 300 120" style={{ width: "100%", height: "calc(100% - 24px)" }}>
            <g stroke="#2e3747" strokeWidth="2" fill="none">
              <path d="M40 60 C 90 60, 90 25, 140 25" /><path d="M40 60 C 90 60, 90 95, 140 95" /><path d="M160 25 C 200 25, 200 60, 250 60" />
            </g>
            <g fill="#1f2736" stroke="#36415a">
              <circle cx="40" cy="60" r="12" /><circle cx="150" cy="25" r="10" /><circle cx="150" cy="95" r="10" />
            </g>
            <circle cx="260" cy="60" r="12" fill="rgba(47,123,255,.2)" stroke="var(--accent)" />
          </svg>
        )}
        {kind === "editor" && (
          <div style={{ padding: "12px 16px" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
              {[18, 18, 18].map((w, i) => <span key={i} className="sk" style={{ width: w, margin: 0 }} />)}
              <span className="sk" style={{ width: 30, margin: 0, background: "rgba(var(--accent-rgb),.4)" }} />
            </div>
            <div className="sk" style={{ width: "50%", height: 12, margin: "0 0 10px" }} />
            <div className="sk" style={{ width: "92%", margin: "0 0 6px" }} />
            <div className="sk" style={{ width: "86%", margin: "0 0 6px" }} />
            <div className="sk" style={{ width: "70%", margin: 0 }} />
          </div>
        )}
        {caption && (
          <div className="mono" style={{ position: "absolute", bottom: 10, left: 12, fontSize: 11, color: "var(--dim)" }}>{caption}</div>
        )}
      </Window>
    </div>
  );
}

export function DemoVisual({ site }: { site: DemoSite }) {
  const { bg, ink, button, soft } = site.palette;
  return (
    <div className="shot" style={{ background: bg }} aria-hidden="true">
      <Window style={{ background: "#fff", borderColor: soft }}>
        {site.layout === "clinic" ? (
          <div style={{ padding: 14 }}>
            <div style={{ height: 10, width: "55%", background: ink, borderRadius: 3 }} />
            <div style={{ height: 7, width: "75%", background: soft, borderRadius: 3, marginTop: 8 }} />
            <div style={{ display: "inline-block", marginTop: 12, height: 16, width: 90, borderRadius: 5, background: button }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, marginTop: 12 }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ height: 30, background: soft, borderRadius: 4 }} />)}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 10, padding: 14 }}>
            <div style={{ flex: 1 }}>
              <div style={{ height: 10, width: "80%", background: ink, borderRadius: 3 }} />
              <div style={{ height: 7, width: "90%", background: soft, borderRadius: 3, marginTop: 8 }} />
              <div style={{ height: 7, width: "60%", background: soft, borderRadius: 3, marginTop: 6 }} />
            </div>
            <div style={{ width: "40%", border: `1px solid ${soft}`, borderRadius: 6, padding: 6 }}>
              <div style={{ height: 8, background: soft, borderRadius: 3, marginBottom: 5 }} />
              <div style={{ height: 8, background: soft, borderRadius: 3, marginBottom: 5 }} />
              <div style={{ height: 12, background: button, borderRadius: 3 }} />
            </div>
          </div>
        )}
      </Window>
    </div>
  );
}
