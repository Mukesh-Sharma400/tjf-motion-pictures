// Heading, introduction and background image at the top of each page.
// `seo` is the title and description for search results and link previews.

import { company } from "./site";

export const homePage = {
  seo: { description: company.description },
};

export const filmographyPage = {
  seo: {
    title: "Filmography",
    description:
      "Watch short films by TJF Motion Pictures, including the Hindi thriller A Brief Case.",
  },
  heading: "Filmography",
  description:
    "Discover a curated list of films, from iconic blockbusters to acclaimed indie gems, showcasing a wide range of cinematic artistry.",
  backgroundImage: "/assets/filmography-background.jpg",
};

export const galleryPage = {
  seo: {
    title: "Gallery",
    description: "Photos of TJF Motion Pictures at film festivals and events.",
  },
  heading: "Gallery",
  // TODO: placeholder text
  description:
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Animi vero autem assumenda natus, ipsam rem voluptatibus",
  backgroundImage: "/assets/hero-background.png",
};

export const mediaPage = {
  seo: {
    title: "Media",
    description:
      "Award moments and videos from TJF Motion Pictures, including the Best Director award for Kushal Jadhav.",
  },
  heading: "Media",
  // TODO: placeholder text
  description:
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Animi vero autem assumenda natus, ipsam rem voluptatibus",
  backgroundImage: "/assets/media-background.jpeg",
};
