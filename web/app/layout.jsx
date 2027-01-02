import "./globals.css";
import Shell from "@/components/Shell";
import Script from "next/script";
import { SITE, ADS_ID } from "@/lib/site";

export const metadata = { metadataBase: new URL(SITE), icons: { icon: "/favicon.svg" } };
export const viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return <html lang="en" data-scroll-behavior="smooth"><body><Shell>{children}</Shell>{ADS_ID && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" /><Script id="gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${ADS_ID}");`}</Script></>}</body></html>;
}
