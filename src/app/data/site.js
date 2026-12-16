// Company details, navigation and settings shared by every page.
// Edit values here and everything that uses them updates together.

import logo from "../../../public/assets/logo.jpg";

export const company = {
  name: "TJF Motion Pictures",
  logo,
  siteUrl: "https://tjf-motion-pictures.vercel.app",
  description:
    "TJF Motion Pictures is a Mumbai film production company making award-winning Hindi short films, including A Brief Case and Crossroads.",
  email: "tjfmotionpictures@gmail.com",
  location: "Mumbai, Maharashtra, India",
};

export const seo = {
  keywords:
    "TJF Motion Pictures, Hindi short films, Kushal Jadhav, A Brief Case, Newton's Pendulum, Crossroads, Mumbai film production",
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

export const socialLinks = [
  {
    icon: "bi-youtube",
    href: "https://www.youtube.com/@tjf_motion_pictures",
    label: "YouTube",
  },
  {
    icon: "bi-instagram",
    href: "https://www.instagram.com/tjf_motion_pictures/",
    label: "Instagram",
  },
  {
    icon: "bi-facebook",
    href: "https://www.facebook.com/tjfmotionpictures/",
    label: "Facebook",
  },
  {
    icon: "bi-twitter-x",
    href: "https://twitter.com/TJFMotionPic",
    label: "X (Twitter)",
  },
  {
    icon: "bi-pinterest",
    href: "https://in.pinterest.com/tjfmotionpic/",
    label: "Pinterest",
  },
  {
    // The icon set has no Tumblr logo, so its initial is shown instead
    initial: "t",
    href: "https://tjfmotionpictures.tumblr.com/",
    label: "Tumblr",
  },
];
