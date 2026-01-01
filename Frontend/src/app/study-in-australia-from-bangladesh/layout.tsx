import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Study in Australia from Bangladesh with Scholarships with UKWAY",
  description:
    "Study in Australia from Bangladesh with UKWAY. Best student visa consultancy firm for Australia scholarships, top universities, admissions, and expert guidance on Australia student visa",
};
export default function HelloLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bg-white px-[5%]">{children}</div>;
}
