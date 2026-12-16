import { company, routes } from "./data/site";
import { filmPath, films } from "./data/films";

// Served at /sitemap.xml. Lists every menu page and film.
export default function sitemap() {
  const paths = [
    ...routes.map((route) => route.path),
    ...films.map(filmPath),
  ];

  return paths.map((path) => ({ url: `${company.siteUrl}${path}` }));
}
