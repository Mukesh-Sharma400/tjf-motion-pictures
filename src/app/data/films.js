// Films, the Filmography list and the home page slider.

import filmPoster from "../../../public/assets/film.jpg";
import heroBackground from "../../../public/assets/hero-background.png";

// `slug` matches the folder in (root)/filmography.
// A film is added to the sitemap once it has a `videoUrl`.
export const films = {
  briefCase: {
    slug: "brief-case",
    title:
      "A Brief Case - A Hindi, Thriller Short Film | Some secrets can kill",
    company: "Pocket Films",
    description:
      "While the city is sleeping, Senior Inspector Deshmukh is secretly out in search of a briefcase. But he cannot accomplish his secret mission without the help of a lock decoding expert Inspector Sadhu. Being loyal to his duty as a cop, will Sadhu help Deshmukh in his dark intended mission? And what is so important in that briefcase?",
    // TODO: this poster is for The Guilt
    poster: filmPoster,
    // TODO: this is the award clip, not the film
    videoUrl: "https://youtu.be/xy49Qp3Npdo",
  },
  theGuilt: {
    slug: "the-guilt",
    title: "The Guilt | Hindi Short Film | Kushal Jadhav | Hook Films",
    description:
      "The Short film unfolds as a down falling gangster finds himself in the midst of a dilemma, due to defeated fortune, standing in the way of his mental peace. Dealing with the guilt and sin, the past stands undeniable and hazy. Living in his final moments and getting through his days of Guilt, will he be able to make it in the end or will eventually succumb to his deeds.",
    poster: filmPoster,
  },
  // TODO: these two, and The Guilt, have no page content yet
  crossRoads: { slug: "cross-roads", title: "Cross Roads" },
  walkInTheDark: { slug: "walk-in-the-dark", title: "Walk in the Dark" },
};

export const filmPath = (film) => `/filmography/${film.slug}`;

// Cards on the Filmography page.
// TODO: the same film is repeated as a placeholder
export const filmographyList = [
  films.briefCase,
  films.briefCase,
  films.briefCase,
  films.briefCase,
];

// "More Videos" on the A Brief Case page.
// TODO: the same film is repeated as a placeholder
export const moreVideos = [films.theGuilt, films.theGuilt, films.theGuilt];

// Home page slider. Add `film: films.briefCase` to a slide to make its
// "Watch Now" button open that film. Without it, the button opens Filmography.
// TODO: placeholder films, replace with real ones
export const heroSlides = [
  {
    image: heroBackground,
    title: "Film 1",
    description:
      "A thrilling adventure of a hero embarking on a journey to save the world from impending doom.",
  },
  {
    image: heroBackground,
    title: "Film 2",
    description:
      "A romantic tale that explores the intricacies of love and relationships in a modern setting.",
  },
  {
    image: heroBackground,
    title: "Film 3",
    description:
      "A gripping drama that delves into the complexities of family dynamics and secrets.",
  },
  {
    image: heroBackground,
    title: "Film 4",
    description:
      "An inspiring story of overcoming adversity and finding strength in unexpected places.",
  },
  {
    image: heroBackground,
    title: "Film 5",
    description:
      "A dark mystery that unravels through a series of unexpected twists and turns.",
  },
  {
    image: heroBackground,
    title: "Film 6",
    description:
      "A comedic exploration of life's absurdities through the eyes of a quirky protagonist.",
  },
];
