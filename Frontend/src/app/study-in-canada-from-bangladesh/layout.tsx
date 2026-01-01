import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "UKWAY- Study in Canada from Bangladesh. Student Visa in Canada",
  description:
    "Study in Canada from Bangladesh and transform your career. Get student visa in Canada and explore new opportunities with UKWAY best Canadian visa agency in Bangladesh.",
};
export default function HelloLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bg-white px-[5%]">{children}</div>;
}
