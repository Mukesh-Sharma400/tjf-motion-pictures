"use client";

import styled from "styled-components";

// The coloured light behind every page. It stretches the tiny preview Next.js
// makes of each picture, so it costs no extra download. With several pictures,
// `active` picks the one shown and the light fades from one to the next.
export const Ambient = ({ images, active = 0 }) => (
  <Backdrop aria-hidden="true">
    {images.map((image, index) => (
      <Light
        key={image.src}
        $on={index === active}
        style={{ backgroundImage: `url("${image.blurDataURL}")` }}
      />
    ))}
    <Shade />
  </Backdrop>
);

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: var(--navy);
`;

const Light = styled.div`
  position: absolute;
  inset: -80px;
  background-size: cover;
  background-position: center;
  filter: blur(50px) saturate(190%) brightness(1.15);
  opacity: ${(props) => (props.$on ? 1 : 0)};
  transition: opacity 0.9s ease;
`;

/* Keeps text readable whatever the colour of the light */
const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    rgba(10, 14, 36, 0.45),
    rgba(10, 14, 36, 0.6) 60%,
    rgba(10, 14, 36, 0.72)
  );
`;
