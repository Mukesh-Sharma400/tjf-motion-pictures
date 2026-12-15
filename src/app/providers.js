"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { store } from "./redux";
import { useEffect } from "react";
import { Provider } from "react-redux";
import Theme from "./components/Theme";
import StyledComponentsRegistry from "./registry";

export function Providers({ children }) {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <Provider store={store}>
      <StyledComponentsRegistry>
        <Theme>{children}</Theme>
      </StyledComponentsRegistry>
    </Provider>
  );
}
