import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import BottomTabBar from "../components/BottomTabBar";

export const metadata: Metadata = {
  title: "Agentic Service Booking AI",
  description: "Book local services using AI. Powered by Antigravity Orchestration.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950 text-white min-h-screen">
        <div className="page-wrapper">
          <Navbar />
          <div className="pb-16 md:pb-0">
            {children}
          </div>
          <BottomTabBar />
        </div>
      </body>
    </html>
  );
}
