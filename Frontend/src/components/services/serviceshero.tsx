import React, { useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";

const HeroSection: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  const variants = {
    hidden: { y: 100, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <img
      src="/services.png"
      width={1000}
      height={1000}
      // layout="responsive"
      alt="service Banner"
      className="w-full h-auto object-cover"
    />
  );
};

export default HeroSection;
