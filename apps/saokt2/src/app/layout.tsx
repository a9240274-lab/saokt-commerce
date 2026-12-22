import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "SAOKT2", description: "LAN premium skincare store" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
