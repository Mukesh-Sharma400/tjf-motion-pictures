import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ContactPopup } from "./ContactPopup";
import { company, contactButtonLabel, routes } from "@/app/data/site";

export const Header = () => {
  const pathName = usePathname();
  const [menuOpened, setMenuOpened] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);

  useEffect(() => {
    if (!menuOpened) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpened(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpened]);

  return (
    <>
      <DisplayWrapper>
        <LogoNameWrapper href="/">
          <Logo src={company.logo} alt={company.name} />
          <Name>{company.name}</Name>
        </LogoNameWrapper>
        <MenuToggle
          type="button"
          aria-label={menuOpened ? "Close menu" : "Open menu"}
          aria-expanded={menuOpened}
          aria-controls="header-menu"
          onClick={() => setMenuOpened(!menuOpened)}
        >
          <i className={menuOpened ? "bi bi-x-lg" : "bi bi-list"}></i>
        </MenuToggle>
        <RoutesWrapper id="header-menu" $menuOpened={menuOpened}>
          {routes.map((page) => (
            <Route
              key={page.path}
              href={page.path}
              onClick={() => setMenuOpened(false)}
              className={
                pathName === page.path || pathName.startsWith(page.path + "/")
                  ? "active"
                  : ""
              }
            >
              {page.label}
            </Route>
          ))}
          <ContactBtn
            onClick={() => {
              setMenuOpened(false);
              setShowContactPopup(true);
            }}
          >
            {contactButtonLabel}
          </ContactBtn>
        </RoutesWrapper>
      </DisplayWrapper>
      {showContactPopup && (
        <ContactPopup
          handleClose={() => {
            setShowContactPopup(false);
          }}
        />
      )}
    </>
  );
};

const DisplayWrapper = styled.div`
  width: calc(100% - 40px);
  max-width: 850px;
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-radius: 40px;
  background: rgba(0, 0, 0, 0.5);
  box-shadow: 0 0px 20px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10.1px);
  -webkit-backdrop-filter: blur(10.1px);
  border: 1px solid rgba(0, 0, 0, 1);
  z-index: 2;
  transition: all 0.5s ease-in-out;
`;

const LogoNameWrapper = styled(Link)`
  display: flex;
  align-items: center;
  gap: 16px;
  text-decoration: none;
  transition: all 0.5s ease-in-out;
`;

const Logo = styled(Image)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transition: all 0.5s ease-in-out;
`;

const Name = styled.p`
  font-size: 20px;
  font-weight: 600;
  color: white;
  white-space: nowrap;
  transition: all 0.5s ease-in-out;

  @media (max-width: 400px) {
    font-size: 17px;
  }
`;

const MenuToggle = styled.button`
  display: none;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  padding: 0;
  font-size: 26px;
  color: white;
  border-radius: 50%;
  background: transparent;

  &:focus-visible {
    box-shadow: 0 0 0 2px white;
  }

  @media (max-width: 890px) {
    display: flex;
  }
`;

const RoutesWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;

  /* Becomes a dropdown panel under the header */
  @media (max-width: 890px) {
    display: ${(props) => (props.$menuOpened ? "flex" : "none")};
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    right: 0;
    max-height: calc(100vh - 110px);
    overflow-y: auto;
    flex-direction: column;
    align-items: stretch;
    padding: 15px;
    border-radius: 20px;
    background: rgba(15, 15, 15, 0.97);
    box-shadow: 0 0px 20px rgba(0, 0, 0, 0.5);
  }
`;

const Route = styled(Link)`
  position: relative;
  font-size: 16px;
  color: white;
  height: 40px;
  text-decoration: none;
  padding: 0px 10px 3px;
  border-radius: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease-in-out;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }

  @media (max-width: 1024px) {
    font-size: 15px;
  }

  @media (max-width: 890px) {
    font-size: 16px;
    flex-shrink: 0;
  }

  &::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    height: 2px;
    background-color: white;
    width: 0;
    transform: translateX(-50%);
    transition:
      width 0.3s ease-in-out,
      background-color 0.3s ease-in-out;
  }

  &:hover::before {
    width: 60%;
  }

  /* The full-width menu rows use colour alone to show the current page */
  @media (max-width: 890px) {
    &::before {
      display: none;
    }
  }

  &.active {
    color: #b92314;
    font-weight: 600;
    &::before {
      width: 60%;
      background-color: #b92314;
    }
  }
`;

const ContactBtn = styled.button`
  font-size: 20px;
  font-weight: 600;
  color: black;
  background-color: white;
  border-radius: 40px;
  height: 40px;
  padding: 0 15px;
  flex-shrink: 0;
  white-space: nowrap;
  transition: all 0.5s ease-in-out;

  &:hover {
    color: white;
    background-color: #191e47;
  }
`;
