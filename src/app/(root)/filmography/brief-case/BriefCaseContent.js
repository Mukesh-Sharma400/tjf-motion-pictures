"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { filmPath, films, moreVideos } from "@/app/data/films";
import BaseLayout from "../../../components/BaseLayout";
import { VideoPlayer } from "../../../components/VideoPlayer";

export default function BriefCaseContent() {
  const film = films.briefCase;

  return (
    <BaseLayout>
      <ContentWrapper>
        <MediaWrapper>
          <VideoWrapper>
            <VideoPlayer
              url={film.videoUrl}
              controls
              width="100%"
              height="100%"
            />
          </VideoWrapper>
          <DetailsWrapper>
            <VideoTitle>{film.title}</VideoTitle>
            <CompanyName>{film.company}</CompanyName>
            <VideoDescription>{film.description}</VideoDescription>
          </DetailsWrapper>
        </MediaWrapper>
        <MoreVideosWrapper>
          <MoreVideosHeader>More Videos</MoreVideosHeader>
          {moreVideos.map((video, index) => (
            <MoreVideoItem key={index} video={video} />
          ))}
        </MoreVideosWrapper>
      </ContentWrapper>
    </BaseLayout>
  );
}

// Links to the film's page once it has a video to watch
const MoreVideoItem = ({ video }) => (
  <MoreVideoWrapper
    {...(video.videoUrl && { as: Link, href: filmPath(video) })}
  >
    <MoreVideoThumbnail>
      {video.poster && <MoreVideoPoster src={video.poster} alt="" />}
    </MoreVideoThumbnail>
    <MoreVideoDetails>
      <MoreVideoTitle>{video.title}</MoreVideoTitle>
      <MoreVideoDescription>{video.description}</MoreVideoDescription>
    </MoreVideoDetails>
  </MoreVideoWrapper>
);

const ContentWrapper = styled.div`
  width: 100%;
  margin: 120px auto 0;
  padding: 0 50px;
  display: flex;
  justify-content: space-between;
  gap: 2rem;

  @media (max-width: 1024px) {
    flex-direction: column;
    padding: 0 20px;
  }
`;

const MediaWrapper = styled.div`
  width: 65%;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 1024px) {
    width: 100%;
  }
`;

const VideoWrapper = styled.div`
  width: 100%;
  height: 410px;
  overflow: hidden;
  border-radius: 10px;
  background-color: grey;

  @media (max-width: 1024px) {
    height: auto;
    aspect-ratio: 16 / 9;
  }
`;

const DetailsWrapper = styled.div`
  color: white;
  background: #272727;
  border-radius: 13px;
  padding: 13px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const VideoTitle = styled.h1`
  font-size: 18px;
  line-height: 1.5;
  font-weight: bold;
`;

const CompanyName = styled.p``;

const VideoDescription = styled.p`
  color: lightgray;
`;

const MoreVideosHeader = styled.div`
  color: white;
  text-align: center;
  background: #272727;
  padding: 5px 13px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
`;

const MoreVideosWrapper = styled.div`
  width: 35%;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 1024px) {
    width: 100%;
  }
`;

const MoreVideoWrapper = styled.div`
  display: flex;
  gap: 0.5rem;
  text-decoration: none;
`;

const MoreVideoThumbnail = styled.div`
  width: 170px;
  min-width: 170px;
  height: 100px;
  overflow: hidden;
  border-radius: 10px;
  background-color: grey;

  @media (max-width: 426px) {
    width: 130px;
    min-width: 130px;
    height: 76px;
  }
`;

const MoreVideoPoster = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const MoreVideoDetails = styled.div`
  color: white;
`;

const MoreVideoTitle = styled.p`
  font-size: 14px;
  font-weight: bold;
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const MoreVideoDescription = styled.p`
  font-size: 12px;
  color: lightgray;
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
`;
