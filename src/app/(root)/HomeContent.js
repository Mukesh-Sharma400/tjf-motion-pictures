"use client";

import Image from "next/image";
import styled from "styled-components";
import { useEffect, useRef, useState } from "react";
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

const ROTATE_EVERY = 3000; // milliseconds

const posters = films.map((film) => film.poster);

const wins = films.flatMap((film) =>
  film.awards
    .filter((award) => award.won)
    .map((award) => ({ ...award, film: film.title }))
);

export default function HomeContent() {
  const [active, setActive] = useState(films.indexOf(featuredFilm));
  const film = films[active];

  // The films take turns on the screen until the visitor picks or plays one, or
  // presses pause. They also wait while the visitor is pointing at them, using
  // the keyboard on them, or has scrolled past.
  const theatre = useRef(null);
  const [isRotating, setIsRotating] = useState(false);
  const [isInUse, setIsInUse] = useState(false);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    // Stay still for people who have asked their device for less motion
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsRotating(!lessMotion.matches);

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(theatre.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isRotating || isInUse || !isInView) return;
    const timer = setInterval(
      () => setActive((current) => (current + 1) % films.length),
      ROTATE_EVERY
    );
    return () => clearInterval(timer);
  }, [isRotating, isInUse, isInView]);

  return (
    <>
      <Ambient images={posters} active={active} />
      <Hero>
        <Intro>
          <h1 data-aos="fade-up">{homePage.heading}</h1>
          <SoftText data-aos="fade-up" data-aos-delay="80">
            {homePage.description}
          </SoftText>
          <Actions data-aos="fade-up" data-aos-delay="160">
            <PrimaryLink href="/filmography">Watch our films</PrimaryLink>
            <SecondaryLink href="#contact">Work with us</SecondaryLink>
          </Actions>
          <SoftText data-aos="fade-up" data-aos-delay="240">
            {homePage.note}
          </SoftText>
        </Intro>

        <Theatre
          ref={theatre}
          aria-label="Our films"
          data-aos="fade-left"
          data-aos-delay="150"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setIsInUse(true);
          }}
          onPointerLeave={() => setIsInUse(false)}
          onFocus={(event) => {
            if (event.target.matches(":focus-visible")) setIsInUse(true);
          }}
          onBlur={() => setIsInUse(false)}
        >
          <ScreenFrame>
            {films.map((item, index) => (
              <Slide key={item.slug} $on={index === active}>
                <VideoPlayer
                  url={item.video}
                  title={item.title}
                  image={item.poster}
                  position={item.posterPosition}
                  sizes="(max-width: 1000px) 100vw, 760px"
                  priority={item === featuredFilm}
                  isActive={index === active}
                  onPlay={() => setIsRotating(false)}
                />
              </Slide>
            ))}
          </ScreenFrame>
          <NowShowing>
            <Captions aria-live={isRotating ? "off" : "polite"}>
              {films.map((item) => (
                <Caption key={item.slug} $on={item === film}>
                  <h2>{item.title}</h2>
                  <p>{item.tagline}</p>
                  <p>{filmFacts(item)}</p>
                </Caption>
              ))}
            </Captions>
            <Controls>
              <SecondaryLink href={filmPath(film)}>About this film</SecondaryLink>
              <RotateButton
                type="button"
                aria-label={isRotating ? "Pause rotation" : "Rotate films"}
                onClick={() => setIsRotating(!isRotating)}
              >
                <i
                  className={`bi ${isRotating ? "bi-pause-fill" : "bi-arrow-repeat"}`}
                ></i>
              </RotateButton>
            </Controls>
          </NowShowing>
          <Reel>
            {films.map((item, index) => (
              <li key={item.slug}>
                <button
                  type="button"
                  aria-label={`Show ${item.title}`}
                  aria-pressed={index === active}
                  onClick={() => {
                    setActive(index);
                    setIsRotating(false);
                  }}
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
          <AwardsPhoto data-aos="fade-right">
            <Image
              src={trophies}
              alt="Three trophies won by A Brief Case, from Moonwhite, Rangkarmi and Rajasthan film festivals"
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 100vw, 480px"
            />
          </AwardsPhoto>
          <div>
            <SectionHeading data-aos="fade-up">
              Award-winning films
            </SectionHeading>
            <ul>
              {wins.map((win, index) => (
                <Win
                  key={`${win.film}-${win.title}`}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                >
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
        <SectionHeading data-aos="fade-up">From the festivals</SectionHeading>
        <MediaGrid>
          {mediaItems.slice(0, 3).map((item, index) => (
            <MediaCard key={item.url} item={item} delay={index * 100} />
          ))}
        </MediaGrid>
        <Actions data-aos="fade-up">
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
  display: grid;
  padding: clamp(6px, 0.8vw, 10px);
  border-radius: var(--radius);
`;

/* The films are stacked in the same place and fade from one to the next */
const Slide = styled.div`
  grid-area: 1 / 1;
  min-width: 0;
  border-radius: calc(var(--radius) - 8px);
  opacity: ${(props) => (props.$on ? 1 : 0)};
  visibility: ${(props) => (props.$on ? "visible" : "hidden")};
  transition:
    opacity 0.7s ease,
    visibility 0.7s;
`;

/* Stacked too, so there is always room for the longest one and the page stays
   still as the films change */
const Captions = styled.div`
  display: grid;
  min-width: 0;
`;

const Caption = styled.div`
  grid-area: 1 / 1;
  visibility: ${(props) => (props.$on ? "visible" : "hidden")};
`;

const Controls = styled.div`
  display: flex;
  gap: 10px;
`;

const RotateButton = styled.button`
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border: 1px solid var(--glass-edge);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  font-size: 22px;
  line-height: 1;
  transition: background-color 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.22);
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
