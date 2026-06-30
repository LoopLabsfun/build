export const metadata = {
  title: "Loop — The Living City of Startups",
  description: "Buildtopia is the living world of Loop — a browser-first 3D isometric city where every building is a real startup. Explore, play, and earn real on-chain assets at looplabs.fun.",
  metadataBase: new URL("https://looplabs.fun"),
  openGraph: {
    title: "Loop — The Living City of Startups",
    description: "A browser-first 3D isometric city where every building is a real startup launched on Loop. Earn xStocks and real assets by playing.",
    url: "https://looplabs.fun",
    siteName: "Loop",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loop — The Living City of Startups",
    description: "Buildtopia: a browser-first 3D isometric city where every building is a real startup. Earn real on-chain assets by playing.",
    site: "@Looplabsfun",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0a0a0f", color: "#f0f0f5" }}>
        {children}
      </body>
    </html>
  );
}
