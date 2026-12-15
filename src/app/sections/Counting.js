import CountUp from "react-countup";
import styled from "styled-components";
import { stats } from "@/app/data/site";
import { Fragment, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

export const Counting = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      setIsVisible(true);
    }
  }, [inView]);

  return (
    <DisplayWrapper ref={ref}>
      {stats.map((stat, index) => (
        <Fragment key={stat.label}>
          {index > 0 && <Divider />}
          <ContentWrapper>
            <Number>
              {isVisible ? (
                <CountUp start={0} end={stat.value} duration={5} />
              ) : (
                "0"
              )}
              {stat.suffix}
            </Number>
            <Label>{stat.label}</Label>
          </ContentWrapper>
        </Fragment>
      ))}
    </DisplayWrapper>
  );
};

const DisplayWrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 50px 0;
  transition: all 0.5s ease-in-out;
`;

const Divider = styled.div`
  width: 2px;
  height: 100px;
  background-color: grey;
  transition: all 0.5s ease-in-out;
`;

const ContentWrapper = styled.div`
  width: 130px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  transition: all 0.5s ease-in-out;
`;

const Number = styled.p`
  font-size: 40px;
  color: white;
  transition: all 0.5s ease-in-out;
`;

const Label = styled.p`
  font-size: 20px;
  color: grey;
  transition: all 0.5s ease-in-out;
`;
