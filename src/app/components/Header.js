"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { company, contactButtonLabel, routes } from "@/app/data/site";
import { frosted } from "./ui";

export const Header = () => {
  const pathName = usePathname();
  const [menuOpened, setMenuOpened] = useState(false);
  const closeMenu = () => setMenuOpened(false);

  useEffect(() => {
    if (!menuOpened) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpened(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpened]);

  const links = routes.map((page) => {
    const isCurrent =
      pathName === page.path || pathName.startsWith(`${page.path}/`);
    return (
      <Route
        key={page.path}
        href={page.path}
        onClick={closeMenu}
        aria-current={isCurrent ? "page" : undefined}
      >
        {page.label}
      </Route>
    );
  });

  return (
    <Wrapper>
      <Bar>
        <Brand href="/" onClick={closeMenu}>
          <Logo src={company.logo} alt="" sizes="44px" priority />
          {company.name}
        </Brand>
        <DesktopNav aria-label="Main">{links}</DesktopNav>
        <ContactLink href="#contact" onClick={closeMenu}>
          {contactButtonLabel}
        </ContactLink>
        <MenuToggle
          type="button"
          aria-label={menuOpened ? "Close menu" : "Open menu"}
          aria-expanded={menuOpened}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpened(!menuOpened)}
        >
          <i className={`bi ${menuOpened ? "bi-x-lg" : "bi-list"}`}></i>
        </MenuToggle>
      </Bar>
      <MobileNav id="mobile-menu" aria-label="Main" hidden={!menuOpened}>
        {links}
        <Route href="#contact" onClick={closeMenu}>
          {contactButtonLabel}
        </Route>
      </MobileNav>
    </Wrapper>
  );
};

const mobile = "@media (max-width: 820px)";

const Wrapper = styled.header`
  position: fixed;
  top: 16px;
  left: 0;
  right: 0;
  z-index: 10;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--gutter);
  pointer-events: none;

  > * {
    pointer-events: auto;
  }
`;

const Bar = styled.div`
  ${frosted}
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: 999px;
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: auto;
  padding-right: 8px;
  border-radius: 999px;
  font-family: var(--font-display), "Arial Narrow", sans-serif;
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;

  @media (max-width: 380px) {
    font-size: 22px;
    gap: 8px;
  }
`;

const Logo = styled(Image)`
  width: 44px;
  height: 44px;
  border-radius: 50%;
`;

const DesktopNav = styled.nav`
  display: flex;
  gap: 4px;

  ${mobile} {
    display: none;
  }
`;

const Route = styled(Link)`
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  &[aria-current] {
    background: rgba(255, 255, 255, 0.18);
  }
`;

const ContactLink = styled.a`
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: white;
  color: var(--navy);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s;

  &:hover {
    background: #d9dcec;
  }

  @media (max-width: 480px) {
    display: none;
  }
`;

const MenuToggle = styled.button`
  display: none;
  width: 44px;
  height: 44px;
  place-items: center;
  border-radius: 50%;
  font-size: 26px;
  line-height: 1;

  ${mobile} {
    display: grid;
  }
`;

const MobileNav = styled.nav`
  ${frosted}
  background: rgba(14, 18, 44, 0.86);
  display: none;

  ${mobile} {
    display: grid;
    gap: 4px;
    margin-top: 10px;
    padding: 10px;
    border-radius: var(--radius);
  }

  &[hidden] {
    display: none;
  }

  ${Route} {
    min-height: 52px;
    font-size: 18px;
    border-radius: var(--radius-small);
  }
`;
