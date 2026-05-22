import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "JAS Automation OS",
  description: "WhatsApp automation platform for lead management and workflow automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-dark antialiased">
        <Sidebar />
        <main className="lg:pl-72">
          <div className="min-h-screen p-4 pt-16 lg:p-8 lg:pt-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
