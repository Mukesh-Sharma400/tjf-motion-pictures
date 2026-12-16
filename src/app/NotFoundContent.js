"use client";

import { Ambient } from "@/app/components/Ambient";
import { Container, PageHeader, PrimaryLink } from "@/app/components/ui";
import { findFilm } from "@/app/data/films";

export default function NotFoundContent() {
  return (
    <>
      <Ambient images={[findFilm("walk-in-the-dark").poster]} />
      <PageHeader
        heading="Page not found"
        description="This page doesn't exist or has moved. Our films are a good place to continue."
      />
      <Container>
        <PrimaryLink href="/filmography">Watch our films</PrimaryLink>
      </Container>
    </>
  );
}
