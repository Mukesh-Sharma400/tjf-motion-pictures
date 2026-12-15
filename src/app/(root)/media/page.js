import MediaContent from "./MediaContent";
import { pageMetadata } from "@/app/metadata";
import { mediaPage } from "@/app/data/pages";

export const metadata = pageMetadata({ ...mediaPage.seo, path: "/media" });

export default function Media() {
  return <MediaContent />;
}
