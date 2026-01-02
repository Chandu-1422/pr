import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ModalProvider } from "@/components/modal/ModalProvider";

export const metadata: Metadata = {
  title: "Ally Spaces | Best Co-working Spaces",
  description: "Ally Spaces",
  icons: {
    icon: '/top bar.png', // 👈 your logo path here
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}
      >
        {/* ✅ MODAL PROVIDER WRAPS ENTIRE APP */}
        <ModalProvider>
          {children}
        </ModalProvider>

        <Analytics />
      </body>
    </html>
  );
}
