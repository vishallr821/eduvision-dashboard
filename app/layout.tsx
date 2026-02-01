import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EduVision Dashboard",
  description: "AI-based Attendance System for Rural Schools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-slate-50 flex`}>
        <Sidebar />
        <main className="flex-1 ml-64 min-w-0">
          {children}
        </main>
      </body>
    </html>
  );
}
