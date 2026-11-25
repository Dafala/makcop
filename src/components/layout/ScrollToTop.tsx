import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Health Data Analysts CoP";
  }, [pathname]);
  return null;
};

export default ScrollToTop;
