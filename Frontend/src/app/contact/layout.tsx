import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contact Us - UKWAY",
  description:
    "We’re here to answer your questions provide all the information you need on our study abroad programs Call +8801620353926 to solve your problems within your budget timeframe!",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section>{children}</section>;
}
