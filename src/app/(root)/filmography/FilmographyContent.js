"use client";

import { Ambient } from "@/app/components/Ambient";
import { FilmCard, FilmGrid } from "@/app/components/FilmCard";
import { Container, PageHeader } from "@/app/components/ui";
import { featuredFilm, films } from "@/app/data/films";
import { filmographyPage } from "@/app/data/pages";

export default function FilmographyContent() {
  return (
    <>
      <Ambient images={[featuredFilm.poster]} />
      <PageHeader {...filmographyPage} />
      <Container>
        <FilmGrid $showcase>
          {films.map((film, index) => (
            <FilmCard
              key={film.slug}
              film={film}
              showDescription
              delay={(index % 3) * 100}
            />
          ))}
        </FilmGrid>
      </Container>
    </>
  );
}
