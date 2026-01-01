// app/about/layout.tsx
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Top Reasons Why You Should Study Abroad Today!",
  description: "Unlock your potential and expand your horizons! Discover the top reasons to study abroad today, from cultural immersion to career advancement. Embrace the adventure!",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      {children}
    </section>
  );
}
