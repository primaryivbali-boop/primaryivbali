import "./globals.css";
import Shell from "@/components/Shell";
import { SITE } from "@/lib/site";

export const metadata = { metadataBase: new URL(SITE), icons: { icon: "/favicon.svg" } };
export const viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return <html lang="en" data-scroll-behavior="smooth"><body><Shell>{children}</Shell></body></html>;
}
