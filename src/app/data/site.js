// Company details, navigation and settings shared by every page.
// Edit values here and everything that uses them updates together.

import logo from "../../../public/assets/logo.jpg";

export const company = {
  name: "TJF Motion Pictures",
  logo,
  siteUrl: "https://tjf-motion-pictures.vercel.app",
  description:
    "Elevating Short Filmmaking to Art: Our Dedicated Team of Writers, Actors, Technicians, and Storytellers Craft Compelling Narratives with Precision and Passion.",
};

export const seo = {
  keywords:
    "short films, filmmaking, storytelling, cinematography, film production",
  // Shown when a page is shared, e.g. on WhatsApp or Facebook
  previewImage: {
    url: "/assets/link-preview.jpg",
    width: 1200,
    height: 630,
    alt: "TJF Motion Pictures",
  },
};

// Credited in the footer and page metadata
export const developer = {
  name: "Mukesh Sharma",
  url: "https://mukesh-sharma.vercel.app",
};

// Header menu. Every route here is also listed in the sitemap.
export const routes = [
  { path: "/", label: "Home" },
  { path: "/filmography", label: "Filmography" },
  { path: "/gallery", label: "Gallery" },
  { path: "/media", label: "Media" },
];

export const contactButtonLabel = "Let's Talk";

// EmailJS identifiers used by the contact form. These are public by design:
// they are sent to the browser, so never put a private key here.
export const emailSettings = {
  serviceId: "service_5ksuaid",
  templateId: "template_7i93fz4",
  publicKey: "xE-9VLmpyymIJNfMP",
};

// Counters for sections/Counting.js, which no page shows yet.
export const stats = [
  { value: 20, suffix: "+", label: "Awards" },
  { value: 10, suffix: "+", label: "Films" },
  { value: 100, suffix: "+", label: "Countries" },
];

// Not shown anywhere yet.
// TODO: replace with TJF's own accounts. These are the developer's, and
// Pinterest and YouTube both point to Threads.
export const socialLinks = [
  {
    className: "bi bi-facebook",
    href: "https://www.facebook.com/MukeshSharma400",
    label: "Facebook",
  },
  {
    className: "bi bi-twitter-x",
    href: "https://twitter.com/mukesh_sharma36",
    label: "Twitter / X",
  },
  {
    className: "bi bi-instagram",
    href: "https://www.instagram.com/mukesh_sharma400",
    label: "Instagram",
  },
  {
    className: "bi bi-threads",
    href: "https://www.threads.net/mukesh_sharma400",
    label: "Threads",
  },
  {
    className: "bi bi-pinterest",
    href: "https://www.threads.net/mukesh_sharma400",
    label: "Pinterest",
  },
  {
    className: "bi bi-youtube",
    href: "https://www.threads.net/mukesh_sharma400",
    label: "YouTube",
  },
];
