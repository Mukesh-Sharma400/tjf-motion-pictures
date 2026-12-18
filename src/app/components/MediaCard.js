"use client";

import styled from "styled-components";
import { VideoPlayer } from "./VideoPlayer";
import { panel } from "./ui";

// `delay` (milliseconds) staggers the fade-in of cards in a grid
export const MediaCard = ({ item, delay = 0 }) => (
  <Card data-aos="fade-up" data-aos-delay={delay}>
    <VideoPlayer
      url={item.url}
      start={item.start}
      title={item.title}
      image={item.image}
      sizes="(max-width: 700px) 100vw, (max-width: 1280px) 50vw, 400px"
    />
    <div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  </Card>
);

export const MediaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 310px), 1fr));
  gap: clamp(16px, 2.2vw, 28px);
`;

const Card = styled.article`
  ${panel}
  border-radius: var(--radius);
  overflow: hidden;

  > :first-child {
    border-radius: 0;
  }

  > :last-child {
    padding: 18px 22px 22px;
  }

  h3 {
    font-family: inherit;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.35;
    margin-bottom: 6px;
  }

  p {
    color: var(--text-soft);
    font-size: 16px;
  }
`;
