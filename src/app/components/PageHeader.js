import styled from "styled-components";

export const PageHeader = ({ heading, description, backgroundImage }) => (
  <HeaderWrapper $backgroundImage={backgroundImage}>
    <Header>
      <Heading>{heading}</Heading>
      <Description>{description}</Description>
    </Header>
  </HeaderWrapper>
);

const HeaderWrapper = styled.div`
  width: 100%;
  height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(rgba(0, 0, 0, 0), #0f0f0f),
    url("${(props) => props.$backgroundImage}");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  transition: all 0.5s ease-in-out;
`;

const Header = styled.div`
  width: calc(100% - 40px);
  max-width: 850px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: center;
  transition: all 0.5s ease-in-out;
`;

const Heading = styled.h1`
  font-size: 60px;
  color: white;
  transition: all 0.5s ease-in-out;

  @media (max-width: 600px) {
    font-size: 40px;
  }
`;

const Description = styled.p`
  font-size: 20px;
  color: white;
  transition: all 0.5s ease-in-out;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;
