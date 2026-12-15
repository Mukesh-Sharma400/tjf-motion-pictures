"use client";

import { useState } from "react";
import "react-photo-album/rows.css";
import styled from "styled-components";
import "yet-another-react-lightbox/styles.css";
import Lightbox from "yet-another-react-lightbox";
import { RowsPhotoAlbum } from "react-photo-album";
import { albums } from "@/app/data/gallery";
import { galleryPage } from "@/app/data/pages";
import BaseLayout from "../../components/BaseLayout";
import { PageHeader } from "../../components/PageHeader";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";

export default function GalleryContent() {
  const [index, setIndex] = useState(-1);
  const [openAlbum, setOpenAlbum] = useState(0);

  return (
    <BaseLayout>
      <PageHeader {...galleryPage} />
      <ContentWrapper>
        {albums.map((album, albumIndex) => (
          <PhotosAlbumWrapper key={albumIndex}>
            <AlbumHeading>{album.heading}</AlbumHeading>
            <RowsPhotoAlbum
              photos={album.photos}
              targetRowHeight={150}
              onClick={({ index }) => {
                setOpenAlbum(albumIndex);
                setIndex(index);
              }}
            />
          </PhotosAlbumWrapper>
        ))}
      </ContentWrapper>
      <Lightbox
        slides={albums[openAlbum].photos}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        plugins={[Fullscreen, Slideshow, Thumbnails, Zoom]}
      />
    </BaseLayout>
  );
}

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  margin: -50px 50px 50px;

  @media (max-width: 768px) {
    margin: -50px 20px 30px;
    gap: 2rem;
  }
`;

const PhotosAlbumWrapper = styled.div`
  background: #272727;
  padding: 2rem;
  border-radius: 13px;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const AlbumHeading = styled.p`
  font-size: 25px;
  color: white;
  text-align: center;
  margin-bottom: 1.5rem !important;
  transition: all 0.5s ease-in-out;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;
