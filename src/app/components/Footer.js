"use client";

import styled from "styled-components";
import { company, developer, socialLinks } from "@/app/data/site";
import { Container } from "./ui";

export const Footer = () => (
  <Wrapper as="footer">
    <Socials>
      {socialLinks.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
          >
            {social.icon ? (
              <i className={`bi ${social.icon}`}></i>
            ) : (
              <b>{social.initial}</b>
            )}
          </a>
        </li>
      ))}
    </Socials>
    <p>
      © {new Date().getFullYear()} {company.name}, {company.location}
    </p>
    <p>
      Designed and developed by{" "}
      <a href={developer.url} target="_blank" rel="noreferrer">
        {developer.name}
      </a>
    </p>
  </Wrapper>
);

const Wrapper = styled(Container)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 28px;
  padding-top: 40px;
  padding-bottom: 40px;
  font-size: 15px;
  color: var(--text-soft);

  p a {
    color: var(--text);
  }

  @media (max-width: 820px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Socials = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;

  a {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: var(--glass-light);
    border: 1px solid var(--glass-edge);
    color: var(--text);
    font-size: 19px;
    line-height: 1;
    text-decoration: none;
    transition: background-color 0.2s;

    &:hover {
      background: rgba(255, 255, 255, 0.22);
    }
  }
`;
