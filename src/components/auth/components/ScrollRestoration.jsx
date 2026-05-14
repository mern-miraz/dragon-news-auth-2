import { useEffect } from "react";
import { useLocation } from "react-router";

const ScrollRestoration = () => {
  const location = useLocation();

  useEffect(() => {
    const savedScroll = sessionStorage.getItem("newsScrollPosition");

    if (savedScroll) {
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedScroll));
      }, 100);

      sessionStorage.removeItem("newsScrollPosition");
    }
  }, [location.pathname]);

  return null;
};

export default ScrollRestoration;
