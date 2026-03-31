"use client";

import "./globals.css";
import TanstackProvider from "@/providers/TanstackProvider";
import Footer from "@/components/dashboard/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="h-screen overflow-hidden flex flex-col bg-linear-to-br  from-purple-600 via-pink-500 to-red-400">

        <TanstackProvider>

          {/* MAIN CONTENT */}
          <main className="flex-1 overflow-hidden">
            {children}
          </main>

          {/* FOOTER */}
          <Footer />

        </TanstackProvider>

      </body>
    </html>
  );
}