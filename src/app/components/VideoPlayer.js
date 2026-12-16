"use client";

import Image from "next/image";
import styled from "styled-components";
import { useEffect, useState } from "react";
import { frosted } from "./ui";

const youtubePlayerUrl = (url, start = 0) =>
  `https://www.youtube-nocookie.com/embed/${url
    .split("/")
    .pop()}?autoplay=1&rel=0&start=${start}`;

// Shows a picture with a play button. YouTube only loads once it is pressed,
// which keeps pages fast and free of its tracking until then. Facebook videos
// open on Facebook, because its embedded player crops upright videos.
export const VideoPlayer = ({
  url,
  start,
  title,
  image,
  position,
  sizes,
  priority,
  isActive = true,
  onPlay,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Stop the video when it is no longer the one being shown
  useEffect(() => {
    if (!isActive) setIsPlaying(false);
  }, [isActive]);

  const isOnFacebook = url?.includes("facebook.com");

  return (
    <Screen>
      {isPlaying ? (
        <iframe
          src={youtubePlayerUrl(url, start)}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          <Image
            src={image}
            alt=""
            fill
            sizes={sizes}
            priority={priority}
            style={{ objectPosition: position }}
          />
          {isOnFacebook && (
            <PlayButton
              as="a"
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Watch ${title} on Facebook`}
            >
              <PlayIcon>
                <i className="bi bi-facebook"></i>
              </PlayIcon>
            </PlayButton>
          )}
          {url && !isOnFacebook && (
            <PlayButton
              type="button"
              aria-label={`Play ${title}`}
              onClick={() => {
                setIsPlaying(true);
                onPlay?.();
              }}
            >
              <PlayIcon>
                <i className="bi bi-play-fill"></i>
              </PlayIcon>
            </PlayButton>
          )}
        </>
      )}
    </Screen>
  );
};

const Screen = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: inherit;
  background: black;

  img {
    object-fit: cover;
  }

  iframe {
    width: 100%;
    height: 100%;
  }
`;

const PlayIcon = styled.span`
  ${frosted}
  display: grid;
  place-items: center;
  width: clamp(56px, 18%, 88px);
  aspect-ratio: 1;
  border-radius: 50%;
  font-size: clamp(30px, 4vw, 46px);
  line-height: 1;
  transition:
    transform 0.25s,
    background-color 0.25s;

  .bi-play-fill {
    /* A triangle looks off-centre unless it is nudged */
    transform: translateX(6%);
  }
`;

const PlayButton = styled.button`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: inherit;

  &:focus-visible {
    outline-offset: -6px;
  }

  &:hover ${PlayIcon} {
    transform: scale(1.08);
    background: var(--red);
  }
`;
