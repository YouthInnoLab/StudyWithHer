import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudyWithHer - AI Companion",
  description: "An AI-powered study companion for Girls in STEM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} antialiased font-sans text-slate-50`}
      >
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          {/* Main content area */}
          <main className="flex-1 overflow-y-auto bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
