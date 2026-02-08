import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic Creator HQ",
  description:
    "Fully agentic automation workspace for orchestrating your Hindi YouTube channel end-to-end.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-950 text-slate-100 antialiased`}
      >
        <div className="relative min-h-screen w-full overflow-hidden bg-slate-950">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(43,127,255,0.25),_transparent_55%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(130deg,_rgba(4,9,20,0.95),_rgba(9,18,35,0.95))]" />
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex flex-1 flex-col">
              <Topbar />
              <main className="flex-1 overflow-y-auto px-6 pb-12 pt-8">
                {children}
              </main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
