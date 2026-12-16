import HomeContent from "./HomeContent";
import { pageMetadata } from "@/app/metadata";
import { homePage } from "@/app/data/pages";

export const metadata = pageMetadata({ ...homePage.seo, path: "/" });

export default function Home() {
  return <HomeContent />;
}
