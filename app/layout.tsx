import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";
import { ModalProvider } from "@/components/modal/ModalProvider";

export const metadata: Metadata = {
  title: "Ally Spaces | Best Co-working Spaces",
  description: "Ally Spaces",
  icons: {
    icon: '/bar.png', // 👈 your logo path here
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
        <Script id="smatbot-init" strategy="afterInteractive">
      {`
        var chatbot_id = 6263;
        (function() {
          var t, e, a = document, s = "smatbot-chatbot";
          if (!a.getElementById(s)) {
            t = a.createElement("script");
            t.id = s;
            t.type = "text/javascript";
            t.src = "https://plugin.smatbot.com/smatbot_plugin.js.gz";
            e = a.getElementsByTagName("script")[0];
            e.parentNode.insertBefore(t, e);
          }
        })();
      `}
    </Script>

    <Script
      src="https://cdnjs.cloudflare.com/ajax/libs/fingerprintjs2/1.5.1/fingerprint2.min.js"
      strategy="afterInteractive"
    />
        {/* ✅ MODAL PROVIDER WRAPS ENTIRE APP */}
        <ModalProvider>
          {children}
        </ModalProvider>

        <Analytics />
      </body>
    </html>
  );
}
