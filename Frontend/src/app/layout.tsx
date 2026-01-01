import React from "react";
import { VideoModalProvider } from "@/contexts/VideoModalContext";
import CustomHeader from "@/components/hero/header";
import Footer from "@/components/hero/footer";
import AppVideoModal from "@/components/common/AppVideoModal";
import { ToastContainer } from "react-toastify";
import "./globals.css";
import CanonicalHead from "@/components/seo/CanonicalHead";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s",
    default:
      "UKWAY-Top Study Abroad Agency and Education Consultant in Bangladesh",
  },
  description:
    "UKWAY-Top study abroad agency in Bangladesh. Best abroad education consultancy firm for achieving the keys to your dream of studying overseas, and unlocking your global education journey",
  metadataBase: new URL("https://ukwayec.co.uk/"),
  alternates: {
    canonical: "./",
  },
};

const RootLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" className="bg-white">
      <head>
        <CanonicalHead />
        <meta property="og:url" content="https://ukwayec.co.uk" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="UKWAY-Top Study Abroad Agency and Education Consultant in Bangladesh"
        />
        <meta
          property="og:description"
          content="UKWAY-Top study abroad agency in Bangladesh. Best abroad education consultancy firm for achieving the keys to your dream of studying overseas, and unlocking your global education journey"
        />
        <meta
          property="og:image"
          content="https://opengraph.b-cdn.net/production/images/4ba176dc-ab5e-4f65-839a-bfd55ba3ec43.png?token=DLEjIWZnDnNqNLPSckIK_KZE8cmup2wVTkguhwMlAdY&height=386&width=1200&expires=33266379769"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="ukwayec.co.uk" />
        <meta property="twitter:url" content="https://ukwayec.co.uk" />
        <meta
          name="twitter:title"
          content="UKWAY-Top Study Abroad Agency and Education Consultant in Bangladesh"
        />
        <meta
          name="twitter:description"
          content="UKWAY-Top study abroad agency in Bangladesh. Best abroad education consultancy firm for achieving the keys to your dream of studying overseas, and unlocking your global education journey"
        />
        <meta
          name="twitter:image"
          content="https://opengraph.b-cdn.net/production/images/4ba176dc-ab5e-4f65-839a-bfd55ba3ec43.png?token=DLEjIWZnDnNqNLPSckIK_KZE8cmup2wVTkguhwMlAdY&height=386&width=1200&expires=33266379769"
        />
      </head>
      <body>
        <VideoModalProvider>
          <main className="min-h-screen bg-gray-50 overflow-hidden">
            <div className="bg-gray-50 max-w-[1500px] mx-auto">
              <CustomHeader />
              {children}
              <Footer />
            </div>
            <AppVideoModal />
          </main>
          <ToastContainer />
        </VideoModalProvider>
      </body>
    </html>
  );
};

export default RootLayout;
