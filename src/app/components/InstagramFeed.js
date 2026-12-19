"use client";

import { useState } from "react";
import styled from "styled-components";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { socialLinks } from "@/app/data/site";
import { Container, panel, SecondaryLink } from "./ui";

const SHOWN = 12; // of each kind

const profile = socialLinks.find((link) => link.label === "Instagram");

const toSlide = (post, item) => {
  const description = post.caption;
  if (!item.isVideo) {
    return { src: item.image, alt: post.caption || "Instagram photo", description };
  }
  if (!item.video) {
    return { type: "instagram", src: `${post.permalink}embed/` };
  }
  return {
    type: "video",
    poster: item.image,
    sources: [{ src: item.video, type: "video/mp4" }],
    description,
  };
};

// Instagram's own player, for videos it does not let other sites play directly
const renderSlide = ({ slide, offset }) =>
  slide.type === "instagram" ? (
    offset === 0 && (
      <Embed src={slide.src} title="Instagram reel" allow="encrypted-media; fullscreen" />
    )
  ) : undefined;

// Photos and reels from Instagram, which open and play without leaving the site
export const InstagramFeed = ({ posts }) => {
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(-1);

  const groups = [
    { name: "Reels", isVideo: true },
    { name: "Photos", isVideo: false },
  ]
    .map((group) => ({
      ...group,
      posts: posts
        .filter((post) => post.isVideo === group.isVideo)
        .slice(0, SHOWN),
    }))
    .filter((group) => group.posts.length > 0);

  // The lightbox goes through every picture of every post in the group
  const open = (group, post) => {
    const before = group.posts.slice(0, group.posts.indexOf(post));
    setSlides(
      group.posts.flatMap((each) => each.items.map((item) => toSlide(each, item)))
    );
    setIndex(before.flatMap((each) => each.items).length);
  };

  if (groups.length === 0) return null;

  return (
    <Feed>
      {groups.map((group) => (
        <Group key={group.name} data-aos="fade-up">
          <h2>{group.name} from Instagram</h2>
          <Grid>
            {group.posts.map((post) => (
              <li key={post.id}>
                <Tile
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`${post.isVideo ? "Play reel" : "Open photo"}${
                    post.caption ? `: ${post.caption.slice(0, 80)}` : ""
                  }`}
                  $tall={group.isVideo}
                  onClick={() => open(group, post)}
                >
                  {/* Instagram already sizes these, and their addresses change */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {post.image && <img src={post.image} alt="" loading="lazy" />}
                  {post.isVideo && <i className="bi bi-play-fill"></i>}
                  {post.items.length > 1 && <i className="bi bi-images"></i>}
                </Tile>
              </li>
            ))}
          </Grid>
        </Group>
      ))}
      <SecondaryLink href={profile.href} target="_blank" rel="noreferrer">
        <i className="bi bi-instagram"></i> Follow us on Instagram
      </SecondaryLink>
      <Lightbox
        slides={slides}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        plugins={[Captions, Video]}
        captions={{ descriptionTextAlign: "center", descriptionMaxLines: 3 }}
        video={{ autoPlay: true, playsInline: true }}
        controller={{ closeOnBackdropClick: true }}
        render={{ slide: renderSlide }}
      />
    </Feed>
  );
};

const Feed = styled(Container)`
  display: grid;
  justify-items: center;
  gap: clamp(20px, 3vw, 36px);
  margin-bottom: clamp(36px, 5vw, 64px);
`;

const Group = styled.section`
  ${panel}
  width: 100%;
  min-width: 0;
  padding: clamp(16px, 2.6vw, 32px);
  border-radius: var(--radius);

  h2 {
    font-size: clamp(30px, 3.6vw, 44px);
    margin-bottom: 20px;
  }
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(45%, 170px), 1fr));
  gap: 10px;
`;

const Tile = styled.button`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: ${(props) => (props.$tall ? "9 / 16" : "1")};
  border-radius: 10px;
  overflow: hidden;
  background: black;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }

  i {
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 24px;
    line-height: 1;
    color: white;
    filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.8));
  }
`;

const Embed = styled.iframe`
  width: min(100%, 420px);
  height: min(100%, 760px);
  border: 0;
  border-radius: 12px;
  background: white;
`;
