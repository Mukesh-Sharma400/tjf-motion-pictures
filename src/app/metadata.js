import { company, seo } from "./data/site";

// Title, description and link preview for one page. Without a `title`, the
// company name is used on its own.
export function pageMetadata({ title, description, path }) {
  const fullTitle = title ? `${title} | ${company.name}` : company.name;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: company.name,
      type: "website",
      images: [seo.previewImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [seo.previewImage],
    },
  };
}
