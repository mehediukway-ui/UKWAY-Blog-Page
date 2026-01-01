import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "UKWAY: Your Path to Study in the UK from Bangladesh",
  description:
    "Study in UK from Bangladesh with UKWAY. Get student visa in the UK with scholarships. Best UK student visa consultancy firm for expert guidance on admissions, visas, and more.",
};

export default function HelloLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bg-white px-[5%] pt-[5%]">{children}</div>;
}
