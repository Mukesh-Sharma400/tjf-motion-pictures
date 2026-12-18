import "bootstrap-icons/font/bootstrap-icons.css";
import { Instrument_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import StyledComponentsRegistry from "./registry";
import { Aos } from "./components/Aos";
import { Header } from "./components/Header";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { company, developer, seo } from "./data/site";

const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

// Tall and narrow, like the lettering on film posters
const displayFont = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
});

// Pages set their own title, description and link preview (see metadata.js)
export const metadata = {
  metadataBase: new URL(company.siteUrl),
  title: company.name,
  description: company.description,
  keywords: seo.keywords,
  authors: [developer],
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <StyledComponentsRegistry>
          <Header />
          <main>{children}</main>
          <Contact />
          <Footer />
        </StyledComponentsRegistry>
        <Aos />
        <Analytics />
      </body>
    </html>
  );
}
