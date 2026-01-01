"use client";
import { usePathname, useSearchParams } from "next/navigation";
import GoogleTagManager from "../googletag/GoogleTag";
import { useEffect } from "react";

const pixelId = "458728946807645";
const gtmContainerId = "GTM-5XS3QVVJ";

const CanonicalHead = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Initialize Facebook Pixel
      // ReactPixel.init(pixelId);
      // ReactPixel.pageView();
      import("react-facebook-pixel")
        .then((x) => x.default)
        .then((ReactPixel) => {
          ReactPixel.init(pixelId);
          ReactPixel.pageView();
        });
    }
  }, [pathname, searchParams]);
  return (
    <>
      <GoogleTagManager containerId={gtmContainerId} />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-KKXM7HMR"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        ></iframe>
      </noscript>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `
          {
            "@context": "http://www.schema.org",
            "@type": "ProfessionalService",
            "name": "UKWAY",
            "url": "https://ukwayec.co.uk/",
            "logo": "https://ukwayec.co.uk/images/ukwaylogo.webp",
            "image": "https://ukwayec.co.uk/home_banner.png",
            "description": "Ukway Best study abroad agency in Bangladesh. Education consultancy firm in Bangladesh. Student visa processing agency in Bangladesh.",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Level - 4, Keari Plaza, Sat Masjid Road",
              "addressLocality": "Dhanmondi 15",
              "addressRegion": "Dhaka",
              "postalCode": "1209",
              "addressCountry": "Bangladesh"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "23.74392140",
              "longitude": "90.37244570"
            },
            "hasMap": "https://www.google.com/maps/place/UKWAY+Global+Education+Consultants/@23.7441868,90.3711284,18z/data=!4m6!3m5!1s0x3755bf757d0f93cb:0xc523d86e28f865b8!8m2!3d23.7439214!4d90.3724457!16s%2Fg%2F11sd0bvd40?authuser=0&entry=ttu",
            "openingHours": "Mo, Tu, We, Th, Fr, Su 09:00-18:00",
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "Phone",
              "telephone": "+8801896500052"
            }
          }
          `,
        }}
      />
    </>
  );
};

export default CanonicalHead;
