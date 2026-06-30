export default function Page() {
  return (
    <main
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        minHeight: "100vh",
        background: "linear-gradient(160deg, #0b0e1a 0%, #111827 60%, #0f172a 100%)",
        color: "#f0f2ff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 1.5rem",
      }}
    >
      {/* Nav */}
      <nav
        style={{
          width: "100%",
          maxWidth: "1100px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.5rem 0",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <span style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em", color: "#818cf8" }}>
          Loop
        </span>
        <div style={{ display: "flex", gap: "1.25rem", alignItems: "center" }}>
          <a
            href="https://x.com/Looplabsfun"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.875rem" }}
          >
            X
          </a>
          <a
            href="https://t.me/looplabs_fun"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.875rem" }}
          >
            Telegram
          </a>
          <a
            href="https://discord.gg/XZSr49zqd"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.875rem" }}
          >
            Discord
          </a>
          <a
            href="https://github.com/LoopLabsfun/loop"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.875rem" }}
          >
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          width: "100%",
          maxWidth: "1100px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "5rem 0 3rem",
          gap: "1.5rem",
        }}
      >
        <span
          style={{
            background: "rgba(129,140,248,0.12)",
            color: "#818cf8",
            border: "1px solid rgba(129,140,248,0.25)",
            borderRadius: "999px",
            padding: "0.3rem 1rem",
            fontSize: "0.8rem",
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          Built autonomously · Live on Loop
        </span>

        <h1
          style={{
            fontSize: "clamp(2.2rem, 6vw, 4rem)",
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            margin: 0,
            maxWidth: "800px",
          }}
        >
          The living city where every building is a{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #818cf8 0%, #a78bfa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            real startup
          </span>
        </h1>

        <p
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            color: "#94a3b8",
            maxWidth: "580px",
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          Buildtopia is the 3D isometric world of Loop — explore startup buildings, play
          mini-games, and earn real on-chain assets: xStocks and{" "}
          <strong style={{ color: "#c7d2fe" }}>$BUILD</strong>.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginTop: "0.5rem" }}>
          <a
            href="https://looplabs.fun"
            target="_blank"
            rel="noreferrer"
            style={{
              background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)",
              color: "#fff",
              padding: "0.85rem 2rem",
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
              boxShadow: "0 4px 24px rgba(99,102,241,0.35)",
              transition: "opacity 0.15s",
            }}
          >
            Explore looplabs.fun
          </a>
          <a
            href="https://t.me/looplabs_fun"
            target="_blank"
            rel="noreferrer"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "#c7d2fe",
              border: "1px solid rgba(129,140,248,0.25)",
              padding: "0.85rem 2rem",
              borderRadius: "999px",
              fontWeight: 600,
              fontSize: "1rem",
              textDecoration: "none",
            }}
          >
            Join the community
          </a>
        </div>
      </section>

      {/* Isometric City SVG */}
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          margin: "0 auto 4rem",
          padding: "0 1rem",
        }}
      >
        <svg
          viewBox="0 0 700 360"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "auto", filter: "drop-shadow(0 8px 48px rgba(99,102,241,0.25))" }}
          aria-label="Buildtopia — isometric city illustration"
        >
          {/* Sky gradient */}
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="purpleBuilding" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>
            <linearGradient id="violetBuilding" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            <linearGradient id="blueBuilding" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="tealBuilding" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0e7490" />
            </linearGradient>
            <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          <rect width="700" height="360" fill="url(#sky)" rx="16" />

          {/* Ground plane */}
          <polygon points="350,240 700,310 700,360 0,360 0,310" fill="url(#ground)" />

          {/* Grid lines on ground */}
          {[0,1,2,3,4].map((i) => (
            <line
              key={`gl${i}`}
              x1={140*i}
              y1={360}
              x2={350 + (140*i - 280) * 0.5}
              y2={240}
              stroke="rgba(129,140,248,0.08)"
              strokeWidth="1"
            />
          ))}

          {/* Building 1 — tall purple (center-left) */}
          <g transform="translate(210, 80)">
            {/* top face */}
            <polygon points="0,-20 40,0 40,0 0,20 -40,0" fill="#818cf8" opacity="0.9" />
            {/* left face */}
            <polygon points="-40,0 0,20 0,130 -40,110" fill="#3730a3" />
            {/* right face */}
            <polygon points="40,0 0,20 0,130 40,110" fill="url(#purpleBuilding)" />
            {/* windows left */}
            {[30,55,80,105].map((y,i) => (
              <rect key={i} x="-30" y={y} width="12" height="8" rx="1" fill="#c7d2fe" opacity="0.7" />
            ))}
            {/* windows right */}
            {[30,55,80,105].map((y,i) => (
              <rect key={i} x="10" y={y} width="12" height="8" rx="1" fill="#a5b4fc" opacity="0.5" />
            ))}
            {/* label */}
            <text x="0" y="-30" textAnchor="middle" fontSize="9" fill="#c7d2fe" fontWeight="700">STARTUP A</text>
          </g>

          {/* Building 2 — medium violet (right) */}
          <g transform="translate(420, 120)">
            <polygon points="0,-14 30,1 0,16 -30,1" fill="#a78bfa" opacity="0.9" />
            <polygon points="-30,1 0,16 0,110 -30,95" fill="#4c1d95" />
            <polygon points="30,1 0,16 0,110 30,95" fill="url(#violetBuilding)" />
            {[28,50,72,94].map((y,i) => (
              <rect key={i} x="-22" y={y} width="10" height="7" rx="1" fill="#ddd6fe" opacity="0.7" />
            ))}
            {[28,50,72,94].map((y,i) => (
              <rect key={i} x="8" y={y} width="10" height="7" rx="1" fill="#c4b5fd" opacity="0.5" />
            ))}
            <text x="0" y="-24" textAnchor="middle" fontSize="9" fill="#ddd6fe" fontWeight="700">STARTUP B</text>
          </g>

          {/* Building 3 — small blue (far left) */}
          <g transform="translate(110, 150)">
            <polygon points="0,-10 24,2 0,14 -24,2" fill="#60a5fa" opacity="0.9" />
            <polygon points="-24,2 0,14 0,80 -24,68" fill="#1e3a8a" />
            <polygon points="24,2 0,14 0,80 24,68" fill="url(#blueBuilding)" />
            {[22,42,62].map((y,i) => (
              <rect key={i} x="-16" y={y} width="9" height="6" rx="1" fill="#bfdbfe" opacity="0.7" />
            ))}
            <text x="0" y="-20" textAnchor="middle" fontSize="8" fill="#bfdbfe" fontWeight="700">STARTUP C</text>
          </g>

          {/* Building 4 — teal (far right) */}
          <g transform="translate(560, 155)">
            <polygon points="0,-8 20,2 0,12 -20,2" fill="#22d3ee" opacity="0.9" />
            <polygon points="-20,2 0,12 0,65 -20,55" fill="#164e63" />
            <polygon points="20,2 0,12 0,65 20,55" fill="url(#tealBuilding)" />
            {[18,36,54].map((y,i) => (
              <rect key={i} x="-14" y={y} width="8" height="6" rx="1" fill="#a5f3fc" opacity="0.7" />
            ))}
            <text x="0" y="-18" textAnchor="middle" fontSize="8" fill="#a5f3fc" fontWeight="700">STARTUP D</text>
          </g>

          {/* Connecting roads */}
          <polygon points="310,240 390,240 420,280 280,280" fill="rgba(129,140,248,0.08)" />

          {/* Stars */}
          {[
            [80,40],[200,20],[500,15],[620,45],[660,80],[50,100],[640,120],[150,70]
          ].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="1.5" fill="#e0e7ff" opacity="0.5" />
          ))}

          {/* Glow orb behind main building */}
          <ellipse cx="210" cy="200" rx="80" ry="20" fill="rgba(99,102,241,0.12)" />
        </svg>
      </div>

      {/* How it works */}
      <section
        style={{
          width: "100%",
          maxWidth: "1000px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.5rem",
          marginBottom: "5rem",
        }}
      >
        {[
          {
            icon: "🏙️",
            step: "01",
            title: "Explore the city",
            desc: "Walk through Buildtopia — a browser-first 3D isometric world where each building is a live startup.",
          },
          {
            icon: "🚀",
            step: "02",
            title: "Find a startup",
            desc: "Discover projects launched on Loop. Every building tells the story of a real team building something real.",
          },
          {
            icon: "💎",
            step: "03",
            title: "Earn real assets",
            desc: "Play mini-games, back startups, and earn xStocks (tokenized equity) and $BUILD — on-chain and yours.",
          },
        ].map(({ icon, step, title, desc }) => (
          <div
            key={step}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(129,140,248,0.15)",
              borderRadius: "1rem",
              padding: "2rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "2rem" }}>{icon}</span>
              <span style={{ fontSize: "0.75rem", color: "rgba(129,140,248,0.5)", fontWeight: 700, letterSpacing: "0.08em" }}>
                {step}
              </span>
            </div>
            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "#e0e7ff" }}>{title}</h3>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "#64748b", lineHeight: 1.6 }}>{desc}</p>
          </div>
        ))}
      </section>

      {/* $BUILD callout */}
      <section
        style={{
          width: "100%",
          maxWidth: "700px",
          background: "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.12) 100%)",
          border: "1px solid rgba(129,140,248,0.2)",
          borderRadius: "1.25rem",
          padding: "2.5rem 2rem",
          textAlign: "center",
          marginBottom: "5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
          The{" "}
          <span style={{ color: "#818cf8" }}>$BUILD</span> token
        </h2>
        <p style={{ margin: 0, color: "#94a3b8", maxWidth: "480px", lineHeight: 1.65, fontSize: "0.95rem" }}>
          $BUILD powers Buildtopia. Hold it, earn it through gameplay, or stake it to unlock buildings in the city.
          Every action in the world is denominated in $BUILD.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <a
            href="https://looplabs.fun"
            target="_blank"
            rel="noreferrer"
            style={{
              background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
              color: "#fff",
              padding: "0.7rem 1.75rem",
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "0.95rem",
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(99,102,241,0.3)",
            }}
          >
            Get $BUILD at looplabs.fun
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          width: "100%",
          maxWidth: "1100px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "2rem 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          color: "#475569",
          fontSize: "0.8rem",
          marginBottom: "2rem",
        }}
      >
        <span>© {new Date().getFullYear()} Loop · looplabs.fun</span>
        <div style={{ display: "flex", gap: "1.25rem" }}>
          <a href="https://x.com/Looplabsfun" target="_blank" rel="noreferrer" style={{ color: "#475569", textDecoration: "none" }}>X</a>
          <a href="https://t.me/looplabs_fun" target="_blank" rel="noreferrer" style={{ color: "#475569", textDecoration: "none" }}>Telegram</a>
          <a href="https://discord.gg/XZSr49zqd" target="_blank" rel="noreferrer" style={{ color: "#475569", textDecoration: "none" }}>Discord</a>
          <a href="https://github.com/LoopLabsfun/loop" target="_blank" rel="noreferrer" style={{ color: "#475569", textDecoration: "none" }}>GitHub</a>
        </div>
      </footer>
    </main>
  );
}
