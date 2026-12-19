"use client";

import Link from "next/link";
import Image from "next/image";
import styled, { css } from "styled-components";
import { filmFacts, filmPath } from "@/app/data/films";
import { panel } from "./ui";

// `delay` (milliseconds) staggers the fade-in of cards in a grid
export const FilmCard = ({ film, showDescription, delay = 0 }) => (
  <Card href={filmPath(film)} data-aos="fade-up" data-aos-delay={delay}>
    <Poster>
      <Image
        src={film.poster}
        alt=""
        fill
        placeholder="blur"
        sizes="(max-width: 700px) 100vw, (max-width: 1280px) 50vw, 600px"
        style={{ objectPosition: film.posterPosition }}
      />
    </Poster>
    <Caption>
      <Title>{film.title}</Title>
      <Facts>{filmFacts(film)}</Facts>
      {showDescription && <p>{film.description}</p>}
    </Caption>
  </Card>
);

export const FilmGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
  gap: clamp(16px, 2.2vw, 28px);

  /* Rows of three. Two large cards come first when that fills the last row */
  ${(props) =>
    props.$showcase &&
    css`
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));

      @media (min-width: 1060px) {
        grid-template-columns: repeat(6, minmax(0, 1fr));

        > * {
          grid-column: span 2;
        }

        > :first-child:nth-last-child(3n + 2),
        > :first-child:nth-last-child(3n + 2) + * {
          grid-column: span 3;
        }
      }
    `}
`;

const Poster = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;

  img {
    object-fit: cover;
    transition: transform 0.5s ease;
  }
`;

const Card = styled(Link)`
  ${panel}
  display: flex;
  flex-direction: column;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
  transition: background-color 0.25s;

  &:hover {
    background: rgba(255, 255, 255, 0.14);

    img {
      transform: scale(1.04);
    }
  }
`;

const Caption = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 8px 16px;
  padding: 18px 22px 22px;

  p {
    grid-column: 1 / -1;
    color: var(--text-soft);
    font-size: 16px;
    display: -webkit-box;
    overflow: hidden;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }
`;

const Title = styled.h3`
  font-size: 32px;
`;

const Facts = styled.span`
  color: var(--text-soft);
  font-size: 15px;
`;
