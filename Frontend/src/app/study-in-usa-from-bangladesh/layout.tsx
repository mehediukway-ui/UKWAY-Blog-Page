import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Study in USA from Bangladesh with Scholarships with UKWAY",
  description:
    "Study in USA from Bangladesh with UKWAY. Best USA student visa consultancy firm for USA scholarships, top universities, admissions, and expert guidance on USA student visa",
};

export default function HelloLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bg-white px-[5%]">{children}</div>;
}
