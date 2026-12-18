"use client";

// Shared building blocks, so every page has the same glass, spacing and buttons.

import Link from "next/link";
import styled, { css } from "styled-components";

// Blurs whatever is behind it. Use over pictures; blurring is slow on phones,
// so plain panels use `panel` below instead.
export const frosted = css`
  background: var(--glass);
  border: 1px solid var(--glass-edge);
  box-shadow: var(--glass-shadow);
  -webkit-backdrop-filter: var(--glass-blur);
  backdrop-filter: var(--glass-blur);
`;

// Looks the same over the page backdrop, which is already blurred
export const panel = css`
  background: var(--glass-light);
  border: 1px solid var(--glass-edge);
  box-shadow: var(--glass-shadow);
`;

export const Container = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--gutter);
`;

export const Section = styled(Container).attrs({ as: "section" })`
  margin-top: var(--section-gap);
`;

export const SectionHeading = styled.h2`
  font-size: clamp(38px, 5vw, 60px);
  margin-bottom: clamp(22px, 3vw, 36px);
`;

export const SoftText = styled.p`
  color: var(--text-soft);
  max-width: 62ch;
`;

const button = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 50px;
  padding: 0 24px;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.2s,
    transform 0.2s;

  i {
    font-size: 1.25em;
    line-height: 1;
  }

  &:active {
    transform: scale(0.97);
  }
`;

const primary = css`
  ${button}
  background: var(--red);
  color: white;

  &:hover {
    background: #a91f13;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const secondary = css`
  ${button}
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid var(--glass-edge);

  &:hover {
    background: rgba(255, 255, 255, 0.22);
  }
`;

export const PrimaryButton = styled.button`
  ${primary}
`;

export const PrimaryLink = styled(Link)`
  ${primary}
`;

export const SecondaryLink = styled(Link)`
  ${secondary}
`;

const PageHeaderWrapper = styled(Container).attrs({ as: "header" })`
  padding-top: clamp(130px, 17vw, 190px);
  padding-bottom: clamp(32px, 5vw, 56px);

  h1 {
    font-size: clamp(60px, 10vw, 120px);
    line-height: 0.9;
    margin-bottom: 18px;
  }

  p {
    font-size: clamp(17px, 1.6vw, 20px);
  }
`;

export const PageHeader = ({ heading, description }) => (
  <PageHeaderWrapper>
    <h1 data-aos="fade-up">{heading}</h1>
    <SoftText data-aos="fade-up" data-aos-delay="80">
      {description}
    </SoftText>
  </PageHeaderWrapper>
);
