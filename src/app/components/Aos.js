"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

// Starts the scroll animations (elements with a data-aos attribute), with the
// same settings as our other sites. Elements added later, for example after
// moving to another page, are picked up automatically.
export function Aos() {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 700,
      easing: "ease-out-cubic",
      offset: 40,
      // Skip scroll animations for people who ask for less motion
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return null;
}
