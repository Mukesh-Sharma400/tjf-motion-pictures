import Link from "next/link";
import Image from "next/image";
import Slider from "react-slick";
import styled from "styled-components";
import { filmPath, heroSlides } from "@/app/data/films";

export const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    fade: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    pauseOnHover: true,
    nextArrow: <StyledNextArrow />,
    prevArrow: <StyledPrevArrow />,
    appendDots: (dots) => <StyledDots>{dots}</StyledDots>,
  };

  return (
    <DisplayWrapper>
      <MySlider {...settings}>
        {heroSlides.map((slide, index) => (
          <MySlideWrapper key={index}>
            <MySlide>
              <SlideImageWrapper>
                <SlideImage
                  src={slide.image}
                  alt={slide.title}
                  priority={index === 0}
                />
              </SlideImageWrapper>
            </MySlide>
            <SlideDetailsWrapper>
              <FilmName>{slide.title}</FilmName>
              <FilmDescription>{slide.description}</FilmDescription>
              <PlayBtn
                href={slide.film ? filmPath(slide.film) : "/filmography"}
              >
                <i className="bi bi-play-fill"></i> Watch Now
              </PlayBtn>
            </SlideDetailsWrapper>
          </MySlideWrapper>
        ))}
      </MySlider>
    </DisplayWrapper>
  );
};

const DisplayWrapper = styled.div``;

const MySlider = styled(Slider)`
  width: 100%;
  margin: 0 auto;
  transition: all 0.5s ease-in-out;

  /* Keep keyboard focus off the links in faded-out slides */
  .slick-slide[aria-hidden="true"] a {
    visibility: hidden;
  }
`;

const MySlideWrapper = styled.div`
  position: relative;
  transition: all 0.5s ease-in-out;
`;

const MySlide = styled.div`
  width: 100%;
  height: 100%;
  transition: all 0.5s ease-in-out;
`;

const SlideImageWrapper = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden;
  transition: all 0.5s ease-in-out;
`;

const SlideImage = styled(Image)`
  width: 100%;
  height: auto;
  object-fit: contain;
  transition: all 0.5s ease-in-out;

  /* Fill the slide on screens taller than the image */
  @media (max-width: 890px), (orientation: portrait) {
    height: 100%;
    object-fit: cover;
  }
`;

const StyledArrowButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 50px;
  color: white;
  background-color: transparent;
  filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));
  border: none;
  cursor: pointer;
  z-index: 1;
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: translateY(-50%) scale(1.1);
  }

  &.next {
    right: 10px;
  }

  &.prev {
    left: 10px;
  }
`;

const StyledNextArrow = ({ onClick }) => (
  <StyledArrowButton
    type="button"
    aria-label="Next slide"
    className="next"
    onClick={onClick}
  >
    <i className="bi bi-caret-right-fill"></i>
  </StyledArrowButton>
);

const StyledPrevArrow = ({ onClick }) => (
  <StyledArrowButton
    type="button"
    aria-label="Previous slide"
    className="prev"
    onClick={onClick}
  >
    <i className="bi bi-caret-left-fill"></i>
  </StyledArrowButton>
);

const StyledDots = styled.ul`
  position: absolute;
  bottom: 20px;
  display: flex !important;
  list-style: none;
  padding: 0;
  margin: 0;
  justify-content: center;
  width: 100%;
  z-index: 1;

  li {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.5);
    margin: 0 5px;
    transition: all 0.3s ease;

    &.slick-active {
      width: 20px;
      border-radius: 20px;
      background-color: white;
      transform: scale(1.2);
    }

    /* The button inside is transparent, so outline the dot instead */
    &:has(button:focus-visible) {
      outline: 2px solid white;
      outline-offset: 2px;
    }

    button {
      opacity: 0;
      cursor: pointer;
      width: 100%;
      height: 100%;
    }
  }
`;

const SlideDetailsWrapper = styled.div`
  position: absolute;
  bottom: 50px;
  left: 100px;
  max-width: 500px;
  background: rgba(0, 0, 0, 0.3);
  padding: 15px;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all 0.5s ease-in-out;

  /* Stay clear of the arrows on sideways phones */
  @media (max-width: 890px) {
    left: 70px;
    right: 70px;
  }

  @media (max-width: 600px) and (orientation: portrait) {
    left: 20px;
    right: 20px;
  }
`;

const PlayBtn = styled(Link)`
  text-decoration: none;
  width: fit-content;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-radius: 15px;
  font-size: 23px;
  padding: 0 10px;
  color: white;
  background: rgba(255, 255, 255, 0.3);
  transition: all 0.5s ease-in-out;

  & > i {
    font-size: 35px;
    width: 35px;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }
`;

const FilmName = styled.p`
  font-size: 20px;
  color: white;
  font-weight: bold;
  transition: all 0.5s ease-in-out;
`;

const FilmDescription = styled.p`
  color: white;
  font-size: 13px;
  transition: all 0.5s ease-in-out;
`;
