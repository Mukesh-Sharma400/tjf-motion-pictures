import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import StyledComponentsRegistry from "./registry";
import { company, developer, seo } from "./data/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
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
    <html lang="en" className={poppins.variable}>
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
        <Analytics />
      </body>
    </html>
  );
}
