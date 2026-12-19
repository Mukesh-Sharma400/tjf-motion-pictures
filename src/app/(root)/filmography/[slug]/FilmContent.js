"use client";

import Image from "next/image";
import styled from "styled-components";
import { Ambient } from "@/app/components/Ambient";
import { FilmCard, FilmGrid } from "@/app/components/FilmCard";
import { MediaCard, MediaGrid } from "@/app/components/MediaCard";
import { VideoPlayer } from "@/app/components/VideoPlayer";
import {
  Container,
  panel,
  Section,
  SectionHeading,
} from "@/app/components/ui";
import { filmFacts, films, findFilm } from "@/app/data/films";
import { mediaItems } from "@/app/data/media";

export default function FilmContent({ slug }) {
  const film = findFilm(slug);
  const videos = mediaItems.filter((item) => item.film === slug);
  const otherFilms = films.filter((other) => other !== film);

  const details = (
    <Details data-aos="fade-up">
      <h1>{film.title}</h1>
      <Facts>{filmFacts(film)}</Facts>
      <Tagline>{film.tagline}</Tagline>
      <p>{film.description}</p>
    </Details>
  );

  const awards = film.awards.length > 0 && (
    <AwardList data-aos="fade-up" data-aos-delay="100">
      {film.awards.map((award) => (
        <li key={award.title + award.festival}>
          <h3>{award.title}</h3>
          <p>
            {award.festival}, {award.year}
          </p>
        </li>
      ))}
    </AwardList>
  );

  return (
    <>
      <Ambient images={[film.poster]} />
      <Top>
        {film.video ? (
          <>
            <Frame data-aos="fade-up">
              <VideoPlayer
                url={film.video}
                title={film.title}
                image={film.poster}
                position={film.posterPosition}
                sizes="(max-width: 1280px) 100vw, 1180px"
                priority
              />
            </Frame>
            <Columns>
              {details}
              {awards}
            </Columns>
          </>
        ) : (
          <Columns>
            <Frame data-aos="fade-right">
              <Poster
                src={film.poster}
                alt={`${film.title} poster`}
                sizes="(max-width: 900px) 100vw, 600px"
                priority
              />
            </Frame>
            <div>
              {details}
              {awards}
            </div>
          </Columns>
        )}
      </Top>

      <Section aria-label="Credits">
        <Billing data-aos="fade-up">
          {film.credits.map((credit) => (
            <div key={credit.role}>
              <dt>{credit.role}</dt> <dd>{credit.names}</dd>
            </div>
          ))}
        </Billing>
      </Section>

      {videos.length > 0 && (
        <Section>
          <SectionHeading data-aos="fade-up">At the festivals</SectionHeading>
          <MediaGrid>
            {videos.map((item, index) => (
              <MediaCard
                key={item.url}
                item={item}
                delay={(index % 3) * 100}
              />
            ))}
          </MediaGrid>
        </Section>
      )}

      <Section>
        <SectionHeading data-aos="fade-up">More films</SectionHeading>
        <FilmGrid>
          {otherFilms.map((other, index) => (
            <FilmCard
              key={other.slug}
              film={other}
              delay={(index % 4) * 80}
            />
          ))}
        </FilmGrid>
      </Section>
    </>
  );
}

const Top = styled(Container)`
  padding-top: 112px;
`;

const Frame = styled.div`
  ${panel}
  padding: clamp(6px, 0.8vw, 10px);
  border-radius: var(--radius);
  align-self: start;

  > * {
    border-radius: calc(var(--radius) - 8px);
  }
`;

const Poster = styled(Image)`
  width: 100%;
  height: auto;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(28px, 5vw, 72px);

  ${Frame} + & {
    margin-top: clamp(28px, 4vw, 52px);
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Details = styled.div`
  h1 {
    font-size: clamp(54px, 7.5vw, 100px);
    line-height: 0.9;
    margin-bottom: 14px;
  }

  > p:last-child {
    max-width: 62ch;
  }
`;

const Facts = styled.p`
  color: var(--text-soft);
`;

const Tagline = styled.p`
  margin: 18px 0 8px;
  font-size: 20px;
  font-weight: 600;
`;

const AwardList = styled.ul`
  ${Details} + & {
    margin-top: 12px;
  }

  li {
    padding: 14px 0;
    border-bottom: 1px solid var(--glass-edge);
  }

  h3 {
    font-size: 27px;
    margin-bottom: 2px;
  }

  p {
    color: var(--text-soft);
    font-size: 16px;
  }
`;

/* Set like the credits at the bottom of a film poster */
const Billing = styled.dl`
  max-width: 980px;
  margin: 0 auto;
  text-align: center;
  font-family: var(--font-display), "Arial Narrow", sans-serif;
  font-size: clamp(23px, 2.6vw, 32px);
  line-height: 1.25;
  text-transform: uppercase;
  text-wrap: balance;

  div {
    display: inline;
    margin: 0 0.25em;
  }

  dt,
  dd {
    display: inline;
  }

  dt {
    color: var(--text-soft);
    font-size: 0.78em;
    font-weight: 400;
  }

  dd {
    font-weight: 700;
  }
`;
