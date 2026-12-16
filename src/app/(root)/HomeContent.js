"use client";

import Image from "next/image";
import styled from "styled-components";
import { useState } from "react";
import { Ambient } from "@/app/components/Ambient";
import { MediaCard, MediaGrid } from "@/app/components/MediaCard";
import { VideoPlayer } from "@/app/components/VideoPlayer";
import {
  Container,
  frosted,
  panel,
  PrimaryLink,
  SecondaryLink,
  Section,
  SectionHeading,
  SoftText,
} from "@/app/components/ui";
import { featuredFilm, filmFacts, filmPath, films } from "@/app/data/films";
import { mediaItems } from "@/app/data/media";
import { homePage } from "@/app/data/pages";
import trophies from "../../../public/assets/trophies.jpg";

const posters = films.map((film) => film.poster);

const wins = films.flatMap((film) =>
  film.awards
    .filter((award) => award.won)
    .map((award) => ({ ...award, film: film.title }))
);

export default function HomeContent() {
  const [active, setActive] = useState(films.indexOf(featuredFilm));
  const film = films[active];

  return (
    <>
      <Ambient images={posters} active={active} />
      <Hero>
        <Intro>
          <h1>{homePage.heading}</h1>
          <SoftText>{homePage.description}</SoftText>
          <Actions>
            <PrimaryLink href="/filmography">Watch our films</PrimaryLink>
            <SecondaryLink href="#contact">Work with us</SecondaryLink>
          </Actions>
          <SoftText>{homePage.note}</SoftText>
        </Intro>

        <Theatre aria-label="Our films">
          <ScreenFrame>
            {/* The key stops a playing video when another film is picked */}
            <VideoPlayer
              key={film.slug}
              url={film.video}
              title={film.title}
              image={film.poster}
              position={film.posterPosition}
              sizes="(max-width: 1000px) 100vw, 760px"
              priority
            />
          </ScreenFrame>
          <NowShowing>
            <div aria-live="polite">
              <h2>{film.title}</h2>
              <p>{film.tagline}</p>
              <p>{filmFacts(film)}</p>
            </div>
            <SecondaryLink href={filmPath(film)}>About this film</SecondaryLink>
          </NowShowing>
          <Reel>
            {films.map((item, index) => (
              <li key={item.slug}>
                <button
                  type="button"
                  aria-label={`Show ${item.title}`}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                >
                  <Image
                    src={item.poster}
                    alt=""
                    fill
                    sizes="140px"
                    style={{ objectPosition: item.posterPosition }}
                  />
                </button>
              </li>
            ))}
          </Reel>
        </Theatre>
      </Hero>

      <Section>
        <Awards>
          <AwardsPhoto>
            <Image
              src={trophies}
              alt="Three trophies won by A Brief Case, from Moonwhite, Rangkarmi and Rajasthan film festivals"
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 100vw, 480px"
            />
          </AwardsPhoto>
          <div>
            <SectionHeading>Award-winning films</SectionHeading>
            <ul>
              {wins.map((win) => (
                <Win key={`${win.film}-${win.title}`}>
                  <h3>{win.title}</h3>
                  <span>{win.film}</span>
                  <p>
                    {win.festival}, {win.year}
                  </p>
                </Win>
              ))}
            </ul>
          </div>
        </Awards>
      </Section>

      <Section>
        <SectionHeading>From the festivals</SectionHeading>
        <MediaGrid>
          {mediaItems.slice(0, 3).map((item) => (
            <MediaCard key={item.url} item={item} />
          ))}
        </MediaGrid>
        <Actions>
          <SecondaryLink href="/media">All videos</SecondaryLink>
          <SecondaryLink href="/gallery">Photo gallery</SecondaryLink>
        </Actions>
      </Section>
    </>
  );
}

const Hero = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.35fr);
  align-items: center;
  gap: clamp(28px, 4vw, 64px);
  min-height: min(100vh, 900px);
  padding-top: 110px;
  padding-bottom: 32px;

  @media (max-width: 1000px) {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }
`;

const Intro = styled.div`
  h1 {
    font-size: clamp(54px, 7vw, 98px);
    line-height: 0.92;
    margin-bottom: 20px;
  }

  h1 + p {
    font-size: clamp(17px, 1.5vw, 20px);
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 28px 0;
`;

const Theatre = styled.section`
  min-width: 0;
`;

const ScreenFrame = styled.div`
  ${panel}
  padding: clamp(6px, 0.8vw, 10px);
  border-radius: var(--radius);

  > * {
    border-radius: calc(var(--radius) - 8px);
  }
`;

const NowShowing = styled.div`
  ${frosted}
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  margin: clamp(-34px, -3vw, -12px) clamp(14px, 3vw, 36px) 0;
  padding: 16px 20px;
  border-radius: var(--radius);

  /* Move off the screen while a video plays, to leave its controls clear */
  ${ScreenFrame}:has(iframe) + & {
    margin-top: 14px;
  }

  h2 {
    font-size: clamp(30px, 3vw, 40px);
    margin-bottom: 4px;
  }

  p {
    font-size: 16px;
    line-height: 1.45;
  }

  p + p {
    color: var(--text-soft);
    font-size: 15px;
  }
`;

const Reel = styled.ul`
  display: grid;
  grid-template-columns: repeat(${films.length}, minmax(0, 1fr));
  gap: clamp(6px, 1vw, 12px);
  margin-top: 16px;

  button {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    min-height: 44px;
    border-radius: 12px;
    overflow: hidden;
    opacity: 0.6;
    transition: opacity 0.25s;

    &:hover {
      opacity: 1;
    }

    &[aria-pressed="true"] {
      opacity: 1;
      box-shadow: 0 0 0 3px white;
    }
  }

  img {
    object-fit: cover;
  }
`;

const Awards = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.7fr) minmax(0, 1fr);
  gap: clamp(28px, 5vw, 72px);

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const AwardsPhoto = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius);
  overflow: hidden;

  img {
    object-fit: cover;
  }
`;

const Win = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 2px 20px;
  padding: 14px 0;
  border-top: 1px solid var(--glass-edge);

  h3 {
    font-size: 27px;
  }

  p {
    grid-column: 1 / -1;
    color: var(--text-soft);
    font-size: 16px;
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
