export const metadata = {
  title: "Loop — The Living City of Startups",
  description: "Buildtopia is the living world of Loop — a browser-first 3D isometric city where every building is a real startup. Explore, play, and earn real on-chain assets at looplabs.fun.",
  metadataBase: new URL("https://looplabs.fun"),
  openGraph: {
    title: "Loop — The Living City of Startups",
    description: "A browser-first 3D isometric city where every building is a real startup launched on Loop. Earn xStocks and real assets by playing.",
    url: "https://looplabs.fun",
    siteName: "Loop",
    images: [
      {
        url: "https://aysetvbjlzhnswkznxjh.supabase.co/storage/v1/object/public/waitlist-media/GkT9r8T6r9zxsWkcokU97sW4k2AXcaMtL2FtSz2rkDDL/banner-1782772568285.png",
        width: 1200,
        height: 630,
        alt: "Buildtopia — The Living City of Startups",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loop — The Living City of Startups",
    description: "Buildtopia: a browser-first 3D isometric city where every building is a real startup. Earn real on-chain assets by playing.",
    site: "@Looplabsfun",
    images: [
      "https://aysetvbjlzhnswkznxjh.supabase.co/storage/v1/object/public/waitlist-media/GkT9r8T6r9zxsWkcokU97sW4k2AXcaMtL2FtSz2rkDDL/banner-1782772568285.png",
    ],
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
