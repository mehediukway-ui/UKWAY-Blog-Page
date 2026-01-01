"use client";
import Image from "next/image";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

export default function CustomHero() {
  return (
    <div className="relative">
      <img
        src="/new_home_banner.webp"
        width={1}
        height={1}
        // layout="responsive"
        alt="Best study abroad agency in Bangladesh"
        className="w-full h-auto object-cover"
      />
    </div>
  );
}
