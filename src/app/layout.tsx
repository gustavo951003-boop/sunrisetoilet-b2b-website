import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalyticsPageView } from "@/components/site/GoogleAnalyticsPageView";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sunrisetoilet.com"),
  title: {
    default: "Portable Toilet Manufacturer in China | Sunrise Portable Toilets",
    template: "%s | Sunrise Portable Toilets",
  },
  description:
    "Sunrise manufactures HDPE portable toilets for rental fleets, distributors and project buyers. Factory-direct portable toilet supply for Australia, Europe, US and global markets.",
  keywords: [
    "portable toilet manufacturer",
    "portable toilet supplier",
    "HDPE portable toilet",
    "portable restroom manufacturer",
    "portable toilet factory China",
    "portable toilet for rental fleets",
    "portable toilet supplier for Australia",
    "accessible portable toilet supplier",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Portable Toilet Manufacturer in China | Sunrise Portable Toilets",
    description:
      "Factory-direct HDPE portable toilets for rental fleets, distributors and project buyers in Australia, Europe, US and global markets.",
    url: "https://sunrisetoilet.com",
    siteName: "Sunrise Portable Toilets",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/site/hero-yard.webp",
        width: 1200,
        height: 630,
        alt: "Sunrise HDPE portable toilets prepared for export",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portable Toilet Manufacturer in China | Sunrise Portable Toilets",
    description:
      "HDPE portable toilet factory supply for rental fleets, distributors and project buyers.",
    images: ["/images/site/hero-yard.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/next-script-for-ga -- Render the Google Ads snippet directly in the initial HTML. */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-11142818750" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'AW-11142818750');
`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener("click", function (event) {
                if (!(event.target instanceof Element)) return;

                if (event.target.closest('a[href*="mailto"]')) {
                  gtag("event", "conversion", {
                    send_to: "AW-11142818750/a8qYCPT03tAcEL7Xp8Ep",
                  });
                } else if (event.target.closest('a[href*="wa.me"]')) {
                  gtag("event", "conversion", {
                    send_to: "AW-11142818750/KqgoCJuH39AcEL7Xp8Ep",
                  });
                }
              });
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.gtag_report_conversion = function(url, userData) {
                var callback = function () {
                  if (typeof(url) != 'undefined') {
                    window.location = url;
                  }
                };

                if (typeof gtag === 'function') {
                  gtag('event', 'conversion', {
                    'send_to': 'AW-11142818750/ADfXCOOtxMYcEL7Xp8Ep',
                    ...(userData ? { user_data: userData } : {}),
                    'event_callback': callback
                  });
                } else {
                  callback();
                }

                return false;
              };

              gtag('config', 'G-PE774SH1Q5', { send_page_view: false });
            `,
          }}
        />
      </head>
      <body>
        <GoogleAnalyticsPageView />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
