"use client";

import styled from "styled-components";
import { mediaPage } from "@/app/data/pages";
import { mediaItems } from "@/app/data/media";
import BaseLayout from "../../components/BaseLayout";
import { VideoPlayer } from "../../components/VideoPlayer";
import { PageHeader } from "../../components/PageHeader";

export default function MediaContent() {
  return (
    <BaseLayout>
      <PageHeader {...mediaPage} />
      <MediasWrapper>
        {mediaItems.map((item, index) => (
          <MediaWrapper key={index}>
            <VideoWrapper>
              <VideoPlayer
                url={item.url}
                controls
                width="100%"
                height="100%"
                config={{ file: { attributes: { preload: "none" } } }}
              />
            </VideoWrapper>
            <DetailsWrapper>{item.description}</DetailsWrapper>
          </MediaWrapper>
        ))}
      </MediasWrapper>
    </BaseLayout>
  );
}

const MediasWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: -100px auto 0;
  gap: 3rem;
  padding: 50px 0;
`;

const MediaWrapper = styled.div`
  width: 850px;
  height: 300px;
  display: flex;
  align-items: center;
  background: #272727;
  border-radius: 13px;

  @media (max-width: 890px) {
    width: calc(100% - 40px);
    max-width: 533px;
    height: auto;
    flex-direction: column;
  }
`;

const VideoWrapper = styled.div`
  width: 533px;
  min-width: 533px;
  height: 100%;
  overflow: hidden;
  border-radius: 10px 13px 13px 10px;
  background-color: grey;

  @media (max-width: 890px) {
    width: 100%;
    min-width: 0;
    height: auto;
    aspect-ratio: 16 / 9;
  }
`;

const DetailsWrapper = styled.div`
  padding: 1.5rem;
  color: white;
`;
