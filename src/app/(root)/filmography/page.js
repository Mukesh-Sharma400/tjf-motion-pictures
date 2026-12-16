import FilmographyContent from "./FilmographyContent";
import { pageMetadata } from "@/app/metadata";
import { filmographyPage } from "@/app/data/pages";

export const metadata = pageMetadata({
  ...filmographyPage.seo,
  path: "/filmography",
});

export default function Filmography() {
  return <FilmographyContent />;
}
