import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "UKWAY provides the best student visa service in Bangladesh",
  description:
    "Unlock your study abroad dreams with UKWAY! Experience the best student visa services in Bangladesh, ensuring a smooth application process. Start your journey today!",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section>{children}</section>;
}
