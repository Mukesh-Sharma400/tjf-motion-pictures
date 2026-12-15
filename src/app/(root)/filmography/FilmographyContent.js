"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import BaseLayout from "../../components/BaseLayout";
import { PageHeader } from "../../components/PageHeader";
import { filmographyPage } from "@/app/data/pages";
import { filmographyList, filmPath } from "@/app/data/films";

export default function FilmographyContent() {
  return (
    <BaseLayout>
      <PageHeader {...filmographyPage} />
      <FilmsWrapper>
        {filmographyList.map((film, index) => (
          <Film href={filmPath(film)} key={index}>
            <FilmImageWrapper>
              <FilmImage src={film.poster} alt={film.title} />
            </FilmImageWrapper>
            <FilmHeading>{film.title}</FilmHeading>
            <FilmDescription>{film.description}</FilmDescription>
          </Film>
        ))}
      </FilmsWrapper>
    </BaseLayout>
  );
}

const FilmsWrapper = styled.div`
  width: calc(100% - 40px);
  max-width: 850px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: -100px auto 0;
  padding: 50px 0;
  gap: 3rem;
  transition: all 0.5s ease-in-out;

  @media (max-width: 768px) {
    max-width: 500px;
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FilmImageWrapper = styled.div`
  width: 100%;
  height: auto;
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.5s ease-in-out;
`;

const FilmImage = styled(Image)`
  width: 100%;
  height: auto;
  aspect-ratio: 400 / 235;
  overflow: hidden;
  border-radius: 10px 10px 13px 13px;
  transition: all 0.5s ease-in-out;
`;

const Film = styled(Link)`
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 0 10px;
  background: #272727;
  border-radius: 13px;
  text-decoration: none;
  transition: all 0.5s ease-in-out;

  &:hover {
    ${FilmImage} {
      transform: scale(1.1);
    }
  }
`;

const FilmHeading = styled.p`
  color: white;
  padding: 0 10px;
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  transition: all 0.5s ease-in-out;
`;

const FilmDescription = styled.p`
  color: lightgray;
  font-size: 13px;
  padding: 0 10px;
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  transition: all 0.5s ease-in-out;
`;
