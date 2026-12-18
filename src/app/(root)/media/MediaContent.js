"use client";

import styled from "styled-components";
import { Ambient } from "@/app/components/Ambient";
import { MediaCard, MediaGrid } from "@/app/components/MediaCard";
import { Container, PageHeader, SectionHeading } from "@/app/components/ui";
import { films, findFilm } from "@/app/data/films";
import { mediaItems } from "@/app/data/media";
import { mediaPage } from "@/app/data/pages";

// One group of videos per film, in the same order as films.js
const groups = films
  .map((film) => ({
    film,
    items: mediaItems.filter((item) => item.film === film.slug),
  }))
  .filter((group) => group.items.length > 0);

export default function MediaContent() {
  return (
    <>
      <Ambient images={[findFilm("cross-roads").poster]} />
      <PageHeader {...mediaPage} />
      <Container>
        {groups.map(({ film, items }) => (
          <Group key={film.slug}>
            <SectionHeading data-aos="fade-up">{film.title}</SectionHeading>
            <MediaGrid>
              {items.map((item, index) => (
                <MediaCard
                  key={item.url}
                  item={item}
                  delay={(index % 3) * 100}
                />
              ))}
            </MediaGrid>
          </Group>
        ))}
      </Container>
    </>
  );
}

const Group = styled.section`
  & + & {
    margin-top: clamp(48px, 7vw, 88px);
  }
`;
