import { CurrencyProvider } from "./Currency";
import Header from "./Header";
import Footer from "./Footer";
import Floating from "./Floating";

export default function Shell({ children }) {
  return (
    <CurrencyProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Floating />
    </CurrencyProvider>
  );
}
