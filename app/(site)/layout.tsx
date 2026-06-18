import "../styles/globals.css";
import Script from "next/script";
import AmplitudeInitializer from "../components/AmplitudeInitializer";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          id="ezoic-privacy"
          strategy="beforeInteractive"
          data-cfasync="false"
          src="https://cmp.gatekeeperconsent.com/min.js"
        />
        <Script
          id="ezoic-privacy-cmp"
          strategy="beforeInteractive"
          data-cfasync="false"
          src="https://the.gatekeeperconsent.com/cmp.min.js"
        />
        <Script id="ezoic-init" strategy="beforeInteractive">
          {`
            window.ezstandalone = window.ezstandalone || {};
            window.ezstandalone.cmd = window.ezstandalone.cmd || [];
          `}
        </Script>
        <Script
          id="ezoic-loader"
          strategy="beforeInteractive"
          async
          src="//www.ezojs.com/ezoic/sa.min.js"
        />
        <Script
          id="ezoic-analytics"
          strategy="beforeInteractive"
          src="//ezoicanalytics.com/analytics.js"
        />
      </head>
      <body className="bg-base-100 text-base-content">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6LLRSM3Y4E"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-6LLRSM3Y4E');
          `}
        </Script>
        <AmplitudeInitializer />
        <Navbar />
        <main className="container mx-auto px-4 lg:px-8 py-8 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
