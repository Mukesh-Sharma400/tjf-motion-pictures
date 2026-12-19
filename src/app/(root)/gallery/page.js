import GalleryContent from "./GalleryContent";
import { getInstagramPosts } from "@/app/instagram";
import { pageMetadata } from "@/app/metadata";
import { galleryPage } from "@/app/data/pages";

export const metadata = pageMetadata({ ...galleryPage.seo, path: "/gallery" });

// Look for new Instagram posts every hour
export const revalidate = 3600;

export default async function Gallery() {
  return <GalleryContent instagramPosts={await getInstagramPosts()} />;
}
