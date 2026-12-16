import FilmContent from "./FilmContent";
import { pageMetadata } from "@/app/metadata";
import { filmPath, films, findFilm } from "@/app/data/films";

// Only the films in films.js have a page; anything else is "not found"
export const dynamicParams = false;

export const generateStaticParams = () =>
  films.map((film) => ({ slug: film.slug }));

export function generateMetadata({ params }) {
  const film = findFilm(params.slug);
  return pageMetadata({
    title: film.title,
    description: film.description,
    path: filmPath(film),
    image: {
      url: film.poster.src,
      width: film.poster.width,
      height: film.poster.height,
      alt: `${film.title} poster`,
    },
  });
}

export default function Film({ params }) {
  return <FilmContent slug={params.slug} />;
}
