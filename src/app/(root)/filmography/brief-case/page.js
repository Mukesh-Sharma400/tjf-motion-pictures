import BriefCaseContent from "./BriefCaseContent";
import { pageMetadata } from "@/app/metadata";
import { filmPath, films } from "@/app/data/films";

const film = films.briefCase;

export const metadata = pageMetadata({
  title: film.title,
  description: film.description,
  path: filmPath(film),
});

export default function BriefCase() {
  return <BriefCaseContent />;
}
