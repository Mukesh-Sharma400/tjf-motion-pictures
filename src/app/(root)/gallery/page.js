import GalleryContent from "./GalleryContent";
import { pageMetadata } from "@/app/metadata";
import { galleryPage } from "@/app/data/pages";

export const metadata = pageMetadata({ ...galleryPage.seo, path: "/gallery" });

export default function Gallery() {
  return <GalleryContent />;
}
