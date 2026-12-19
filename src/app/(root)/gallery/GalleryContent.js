"use client";

import { useState } from "react";
import styled from "styled-components";
import { RowsPhotoAlbum } from "react-photo-album";
import "react-photo-album/rows.css";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";
import { Ambient } from "@/app/components/Ambient";
import { InstagramFeed } from "@/app/components/InstagramFeed";
import { Container, PageHeader, panel } from "@/app/components/ui";
import { findFilm } from "@/app/data/films";
import { albums } from "@/app/data/gallery";
import { galleryPage } from "@/app/data/pages";

// Small pictures for the grid, and large ones with captions for the lightbox
const thumbnails = (album) =>
  album.photos.map((photo) => ({
    key: photo.src,
    src: photo.thumbnail,
    width: photo.width,
    height: photo.height,
    alt: photo.caption ?? `Photo from ${album.name}`,
  }));

const slides = (album) =>
  album.photos.map((photo) => ({
    src: photo.src,
    width: photo.width,
    height: photo.height,
    alt: photo.caption ?? `Photo from ${album.name}`,
    description: photo.caption,
  }));

export default function GalleryContent({ instagramPosts }) {
  const [openAlbum, setOpenAlbum] = useState(albums[0]);
  const [index, setIndex] = useState(-1);

  return (
    <>
      <Ambient images={[findFilm("the-guilt").poster]} />
      <PageHeader {...galleryPage} />
      <InstagramFeed posts={instagramPosts} />
      <Container>
        {albums.map((album) => (
          <Album key={album.id} id={album.id} data-aos="fade-up">
            <h2>{album.name}</h2>
            <p>
              {album.when} · {album.photos.length} photos
            </p>
            <RowsPhotoAlbum
              photos={thumbnails(album)}
              targetRowHeight={(width) => (width < 600 ? 150 : 220)}
              rowConstraints={{ singleRowMaxHeight: 300 }}
              spacing={10}
              defaultContainerWidth={1180}
              componentsProps={{ button: { "aria-haspopup": "dialog" } }}
              onClick={({ index }) => {
                setOpenAlbum(album);
                setIndex(index);
              }}
            />
          </Album>
        ))}
      </Container>
      <Lightbox
        slides={slides(openAlbum)}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        plugins={[Captions, Counter, Zoom]}
        captions={{ descriptionTextAlign: "center" }}
        controller={{ closeOnBackdropClick: true }}
      />
    </>
  );
}

const Album = styled.section`
  ${panel}
  padding: clamp(16px, 2.6vw, 32px);
  border-radius: var(--radius);

  & + & {
    margin-top: clamp(20px, 3vw, 36px);
  }

  h2 {
    font-size: clamp(30px, 3.6vw, 44px);
  }

  > p {
    margin: 6px 0 20px;
    color: var(--text-soft);
  }

  .react-photo-album--photo {
    border-radius: 10px;
    overflow: hidden;
  }

  .react-photo-album--image {
    transition: transform 0.4s ease;
  }

  .react-photo-album--photo:hover .react-photo-album--image {
    transform: scale(1.05);
  }
`;
