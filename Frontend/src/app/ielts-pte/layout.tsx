import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Master English Language Skills with UKWAY's Expert Guidance",
  description:
    "Unlock your potential with UKWAY’s expert guidance in mastering English language skills. Enhance your communication, boost confidence, and achieve fluency today!",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section>{children}</section>;
}
