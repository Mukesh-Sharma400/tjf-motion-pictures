// Heading and introduction at the top of each page.
// `seo` is the title and description for search results and link previews.

import { company } from "./site";

export const homePage = {
  seo: { description: company.description },
  heading: "We produce exciting short films.",
  description:
    "A passionate team of writers, actors, technicians and storytellers from Mumbai.",
  // Shown beside the buttons
  note: "A Brief Case has been viewed in 190+ countries on ZEE5.",
};

export const filmographyPage = {
  seo: {
    title: "Filmography",
    description:
      "Watch Hindi and Marathi short films by TJF Motion Pictures, including Tichi Tee Paach Varsha, Newton's Pendulum and A Brief Case.",
  },
  heading: "Filmography",
  description:
    "Six short films directed by Kushal Jadhav, all free to watch right here.",
};

export const galleryPage = {
  seo: {
    title: "Gallery",
    description:
      "Photos of TJF Motion Pictures at film festivals in Mumbai, Jaipur and beyond.",
  },
  heading: "Gallery",
  description:
    "The people, trophies and screenings from nine festivals and awards.",
};

export const mediaPage = {
  seo: {
    title: "Media",
    description:
      "Award moments, screenings, Q&As and news coverage of TJF Motion Pictures' short films.",
  },
  heading: "Media",
  description: "Award moments, screenings and news coverage of our films.",
};
