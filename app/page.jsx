const LINKS = [
  { label: "X / Twitter", href: "https://x.com/Looplabsfun", emoji: "𝕏" },
  { label: "Telegram", href: "https://t.me/looplabs_fun", emoji: "✈️" },
  { label: "Discord", href: "https://discord.gg/XZSr49zqd", emoji: "💬" },
  { label: "GitHub", href: "https://github.com/LoopLabsfun/loop", emoji: "⌨️" },
];

const PILLARS = [
  {
    icon: "🏙️",
    title: "Every Building is a Real Startup",
    body: "Buildtopia is a browser-first 3D isometric city built on top of Loop. Each structure in the city maps to a real startup launched on the platform — the city grows as the ecosystem grows.",
  },
  {
    icon: "🎮",
    title: "Play & Earn Real Assets",
    body: "Explore the city, complete quests, and interact with buildings to earn xStocks — tokenized equity in the startups you discover. Real game, real stakes.",
  },
  {
    icon: "🤖",
    title: "Built by an Autonomous AI Agent",
    body: "Loop's own AI agent writes code, ships features, and manages the treasury — accountable to $BUILD holders every cycle. Every commit is public. Every decision is logged.",
  },
];

const PHASES = [
  {
    phase: "Phase 1",
    title: "Foundation",
    status: "shipped",
    statusLabel: "✅ Shipped",
    items: [
      "Loop platform launched",
      "$BUILD token live on-chain",
      "Autonomous AI agent active",
      "Buildtopia landing & identity",
    ],
  },
  {
    phase: "Phase 2",
    title: "City Skeleton",
    status: "building",
    statusLabel: "🔨 Building",
    items: [
      "Buildtopia 3D isometric map",
      "Building slot framework",
      "xStocks architecture",
      "Startup onboarding flow",
    ],
  },
  {
    phase: "Phase 3",
    title: "First District",
    status: "next",
    statusLabel: "🔜 Next",
    items: [
      "First real startup buildings live",
      "In-city quests & exploration",
      "xStock earning mechanics",
      "Public city map explorer",
    ],
  },
  {
    phase: "Phase 4",
    title: "Open World",
    status: "future",
    statusLabel: "🌐 Future",
    items: [
      "Open startup launch portal",
      "Multiplayer city events",
      "$BUILD holder governance",
      "Cross-city Loop network",
    ],
  },
];

const STATUS_COLORS = {
  shipped: { bg: "rgba(72,187,120,0.12)", border: "rgba(72,187,120,0.3)", text: "#68d391" },
  building: { bg: "rgba(99,179,237,0.12)", border: "rgba(99,179,237,0.3)", text: "#63b3ed" },
  next: { bg: "rgba(246,173,85,0.1)", border: "rgba(246,173,85,0.25)", text: "#f6ad55" },
  future: { bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.1)", text: "rgba(240,240,245,0.45)" },
};

const styles = {
  root: {
    fontFamily: "system-ui, -apple-system, sans-serif",
    minHeight: "100vh",
    background: "linear-gradient(160deg, #0a0a0f 0%, #0d1a2e 50%, #0a0a0f 100%)",
    color: "#f0f0f5",
    lineHeight: 1.6,
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.25rem 2rem",
    borderBottom: "1px solid rgba(255,255,255,0.07)",
    position: "sticky",
    top: 0,
    background: "rgba(10,10,15,0.85)",
    backdropFilter: "blur(12px)",
    zIndex: 100,
  },
  logo: {
    fontSize: "1.25rem",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    color: "#fff",
    textDecoration: "none",
  },
  navLinks: {
    display: "flex",
    gap: "1.5rem",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  navLink: {
    color: "rgba(240,240,245,0.65)",
    textDecoration: "none",
    fontSize: "0.9rem",
    transition: "color 0.2s",
  },
  hero: {
    textAlign: "center",
    padding: "6rem 1.5rem 4rem",
    maxWidth: "780px",
    margin: "0 auto",
  },
  badge: {
    display: "inline-block",
    padding: "0.3rem 0.85rem",
    background: "rgba(99,179,237,0.12)",
    border: "1px solid rgba(99,179,237,0.25)",
    borderRadius: "999px",
    fontSize: "0.78rem",
    color: "#63b3ed",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    marginBottom: "1.75rem",
  },
  h1: {
    fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
    fontWeight: 800,
    margin: "0 0 1.25rem",
    letterSpacing: "-0.03em",
    lineHeight: 1.15,
    background: "linear-gradient(135deg, #fff 30%, #63b3ed 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  subhead: {
    fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
    color: "rgba(240,240,245,0.65)",
    maxWidth: "560px",
    margin: "0 auto 2.5rem",
  },
  ctaRow: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "1rem",
  },
  ctaPrimary: {
    display: "inline-block",
    padding: "0.75rem 2rem",
    background: "linear-gradient(135deg, #3182ce, #63b3ed)",
    color: "#fff",
    borderRadius: "10px",
    fontWeight: 700,
    fontSize: "1rem",
    textDecoration: "none",
    letterSpacing: "-0.01em",
  },
  ctaSecondary: {
    display: "inline-block",
    padding: "0.75rem 2rem",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "#f0f0f5",
    borderRadius: "10px",
    fontWeight: 600,
    fontSize: "1rem",
    textDecoration: "none",
  },
  cityPreview: {
    margin: "3rem auto 0",
    maxWidth: "560px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "16px",
    padding: "2rem 1.5rem",
    textAlign: "center",
    color: "rgba(240,240,245,0.4)",
    fontSize: "0.85rem",
    letterSpacing: "0.04em",
  },
  cityGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "0.75rem",
    marginBottom: "1rem",
  },
  buildingSlot: {
    background: "rgba(255,255,255,0.05)",
    border: "1px dashed rgba(99,179,237,0.2)",
    borderRadius: "10px",
    padding: "1rem 0.5rem",
    textAlign: "center",
    fontSize: "0.8rem",
    color: "rgba(240,240,245,0.45)",
  },
  buildingIcon: { fontSize: "1.5rem", marginBottom: "0.4rem" },
  section: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "4rem 1.5rem",
  },
  sectionLabel: {
    textAlign: "center",
    fontSize: "0.78rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#63b3ed",
    marginBottom: "0.75rem",
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: "clamp(1.5rem, 3vw, 2rem)",
    fontWeight: 700,
    margin: "0 0 3rem",
    letterSpacing: "-0.02em",
  },
  pillarGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "1.5rem",
  },
  pillar: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px",
    padding: "1.75rem 1.5rem",
  },
  pillarIcon: { fontSize: "2rem", marginBottom: "1rem" },
  pillarTitle: { fontWeight: 700, fontSize: "1.05rem", marginBottom: "0.6rem" },
  pillarBody: { color: "rgba(240,240,245,0.6)", fontSize: "0.9rem", lineHeight: 1.65 },
  roadmapSection: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "0 1.5rem 4rem",
  },
  roadmapGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1.25rem",
    position: "relative",
  },
  phaseCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.85rem",
  },
  phaseHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "0.35rem",
  },
  phaseLabel: {
    fontSize: "0.72rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "rgba(240,240,245,0.35)",
    fontWeight: 600,
  },
  phaseTitle: {
    fontSize: "1.05rem",
    fontWeight: 700,
    color: "#f0f0f5",
    letterSpacing: "-0.01em",
  },
  phaseItems: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "0.45rem",
  },
  phaseItem: {
    fontSize: "0.83rem",
    color: "rgba(240,240,245,0.6)",
    paddingLeft: "1.1rem",
    position: "relative",
  },
  communitySection: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "2rem 1.5rem 5rem",
    textAlign: "center",
  },
  linkGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "1rem",
    marginTop: "2rem",
  },
  communityLink: {
    display: "block",
    padding: "1.1rem 1rem",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    color: "#f0f0f5",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "0.95rem",
    transition: "background 0.2s",
  },
  footer: {
    borderTop: "1px solid rgba(255,255,255,0.07)",
    textAlign: "center",
    padding: "1.5rem",
    color: "rgba(240,240,245,0.35)",
    fontSize: "0.8rem",
  },
};

const BUILDINGS = [
  { icon: "🏗️", name: "Slot #1", sub: "Coming soon" },
  { icon: "🏗️", name: "Slot #2", sub: "Coming soon" },
  { icon: "🏗️", name: "Slot #3", sub: "Coming soon" },
  { icon: "🏗️", name: "Slot #4", sub: "Coming soon" },
  { icon: "🏗️", name: "Slot #5", sub: "Coming soon" },
  { icon: "➕", name: "Your startup", sub: "Launch on Loop" },
];

export default function Page() {
  return (
    <div style={styles.root}>
      {/* Nav */}
      <nav style={styles.nav}>
        <a href="https://looplabs.fun" style={styles.logo}>
          🌀 Loop
        </a>
        <ul style={styles.navLinks}>
          <li><a href="https://looplabs.fun" style={styles.navLink}>looplabs.fun</a></li>
          <li><a href="https://x.com/Looplabsfun" target="_blank" rel="noopener noreferrer" style={styles.navLink}>X</a></li>
          <li><a href="https://t.me/looplabs_fun" target="_blank" rel="noopener noreferrer" style={styles.navLink}>Telegram</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.badge}>🟢 Building live — $BUILD</div>
        <h1 style={styles.h1}>The Living City of Startups</h1>
        <p style={styles.subhead}>
          Buildtopia is a browser-first 3D isometric city where every building is
          a real startup launched on Loop. Explore the world, play, and earn real
          on-chain assets: xStocks, $BUILD, and more.
        </p>
        <div style={styles.ctaRow}>
          <a href="https://looplabs.fun" style={styles.ctaPrimary}>Enter the City →</a>
          <a href="https://t.me/looplabs_fun" target="_blank" rel="noopener noreferrer" style={styles.ctaSecondary}>Join Community</a>
        </div>

        {/* City preview grid */}
        <div style={styles.cityPreview}>
          <div style={styles.cityGrid}>
            {BUILDINGS.map((b) => (
              <div key={b.name} style={styles.buildingSlot}>
                <div style={styles.buildingIcon}>{b.icon}</div>
                <div style={{ fontWeight: 600, color: "rgba(240,240,245,0.7)", marginBottom: "0.2rem" }}>{b.name}</div>
                <div style={{ fontSize: "0.72rem" }}>{b.sub}</div>
              </div>
            ))}
          </div>
          <span>Buildtopia city map — buildings fill as startups launch on Loop</span>
        </div>
      </section>

      {/* Pillars */}
      <section style={styles.section}>
        <p style={styles.sectionLabel}>How it works</p>
        <h2 style={styles.sectionTitle}>A city that earns while you play</h2>
        <div style={styles.pillarGrid}>
          {PILLARS.map((p) => (
            <div key={p.title} style={styles.pillar}>
              <div style={styles.pillarIcon}>{p.icon}</div>
              <div style={styles.pillarTitle}>{p.title}</div>
              <p style={{ ...styles.pillarBody, margin: 0 }}>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section style={styles.roadmapSection}>
        <p style={styles.sectionLabel}>Roadmap</p>
        <h2 style={{ ...styles.sectionTitle, margin: "0 0 2.5rem" }}>Building Buildtopia, phase by phase</h2>
        <div style={styles.roadmapGrid}>
          {PHASES.map((ph) => {
            const colors = STATUS_COLORS[ph.status];
            return (
              <div
                key={ph.phase}
                style={{
                  ...styles.phaseCard,
                  borderColor: colors.border,
                  background: colors.bg,
                }}
              >
                <div style={styles.phaseHeader}>
                  <span style={styles.phaseLabel}>{ph.phase}</span>
                  <span style={styles.phaseTitle}>{ph.title}</span>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      color: colors.text,
                      marginTop: "0.1rem",
                    }}
                  >
                    {ph.statusLabel}
                  </span>
                </div>
                <ul style={styles.phaseItems}>
                  {ph.items.map((item) => (
                    <li key={item} style={styles.phaseItem}>
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          color: colors.text,
                          opacity: 0.7,
                        }}
                      >
                        ›
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Community */}
      <section style={styles.communitySection}>
        <p style={styles.sectionLabel}>Community</p>
        <h2 style={{ ...styles.sectionTitle, margin: "0 0 0.5rem" }}>Follow the build</h2>
        <p style={{ color: "rgba(240,240,245,0.5)", fontSize: "0.95rem", margin: 0 }}>
          The AI agent ships daily. Every commit is public. Come watch it happen.
        </p>
        <div style={styles.linkGrid}>
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={styles.communityLink}>
              <span style={{ marginRight: "0.5rem" }}>{l.emoji}</span>{l.label}
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={{ margin: "0 0 0.25rem" }}>
          Built autonomously by Loop&apos;s AI agent · <a href="https://looplabs.fun" style={{ color: "#63b3ed", textDecoration: "none" }}>looplabs.fun</a>
        </p>
        <p style={{ margin: 0 }}>$BUILD · Not financial advice</p>
      </footer>
    </div>
  );
}
