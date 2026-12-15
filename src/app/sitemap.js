import { company, routes } from "./data/site";
import { filmPath, films } from "./data/films";

// Served at /sitemap.xml. Films are included once they have a video.
export default function sitemap() {
  const paths = [
    ...routes.map((route) => route.path),
    ...Object.values(films)
      .filter((film) => film.videoUrl)
      .map(filmPath),
  ];

  return paths.map((path) => ({ url: `${company.siteUrl}${path}` }));
}
