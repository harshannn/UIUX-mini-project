import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https";
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "RideShare — Share rides. Save more. Travel together.",
    description: "A safe, affordable and sustainable ride-sharing experience for South India.",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "RideShare — Share rides. Save more.",
      description: "Safe, affordable and sustainable intercity travel.",
      images: [{ url: "/og.png", width: 1536, height: 864, alt: "RideShare social preview" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "RideShare — Share rides. Save more.",
      description: "Safe, affordable and sustainable intercity travel.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
