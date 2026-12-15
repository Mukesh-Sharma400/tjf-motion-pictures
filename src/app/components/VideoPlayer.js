import dynamic from "next/dynamic";

// The player's markup differs between server and browser, so it only renders
// in the browser. The text around it is still in the page's HTML.
export const VideoPlayer = dynamic(() => import("react-player"), {
  ssr: false,
});
