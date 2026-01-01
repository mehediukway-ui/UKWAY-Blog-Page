import { useEffect, useState } from "react";

const useIsInMiddle = (ref: any) => {
  const [isInMiddle, setIsInMiddle] = useState(false);

  useEffect(() => {
    const checkIsInMiddle = () => {
      const element = ref.current;
      if (!element) return;

      const { top, bottom } = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const middleViewport = windowHeight / 2;
      const isElementInMiddle =
        top <= middleViewport && bottom >= middleViewport;
      setIsInMiddle(isElementInMiddle);
    };

    const handleScroll = () => {
      checkIsInMiddle();
    };

    window.addEventListener("scroll", handleScroll);
    checkIsInMiddle(); // Check middle position initially

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ref]);

  return isInMiddle;
};

export default useIsInMiddle;
