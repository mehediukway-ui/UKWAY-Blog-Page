import { useEffect, useState } from "react";

const UseIsVisible = (ref: any) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      const element = ref.current;
      if (!element) return;

      const { top, bottom } = element.getBoundingClientRect();
      const isVisible = top < window.innerHeight && bottom >= 0;
      setIsVisible(isVisible);
    };

    const handleScroll = () => {
      checkVisibility();
    };

    window.addEventListener("scroll", handleScroll);
    checkVisibility(); // Check visibility initially

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ref]);

  return isVisible;
};

export default UseIsVisible;
