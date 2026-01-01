import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | UKWAY",
    default: "UKWAY",
  },
  description: "Educational Consultant",
  metadataBase: new URL("https://ukwayec.co.uk/"),
  alternates: {
    canonical: "./",
  },
};
