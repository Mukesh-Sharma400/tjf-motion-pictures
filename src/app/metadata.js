import { company, seo } from "./data/site";

// Title, description and link preview for one page. Without a `title`, the
// company name is used on its own. Without an `image`, the preview shows the
// default picture from site.js.
export function pageMetadata({
  title,
  description,
  path,
  image = seo.previewImage,
}) {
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
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
