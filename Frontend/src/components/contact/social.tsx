import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
  faLinkedinIn,
  faTwitter,
  faSkype,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

const socialMediaLinks = [
  {
    name: "Facebook",
    link: "https://www.facebook.com/ukwayec.co.uk",
    icon: faFacebookF,
  },
  {
    name: "Facebook BD",
    link: "https://www.facebook.com/ukwayec.co.uk.bd",
    icon: faFacebookF,
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/ukwayeducationconsultants/",
    icon: faInstagram,
  },
  {
    name: "YouTube",
    link: "https://www.youtube.com/channel/UCyIWRgW7CytwrquJF_rFwLA",
    icon: faYoutube,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/ukway-education-consultants-419379240/",
    icon: faLinkedinIn,
  },
  { name: "Twitter", link: "https://twitter.com/UkwayE", icon: faTwitter },
  {
    name: "Skype",
    link: "https://join.skype.com/invite/xjzAGMzsthSV",
    icon: faSkype,
  },
  {
    name: "WhatsApp (UK)",
    link: "https://wa.me/447740599577",
    icon: faWhatsapp,
  },
  {
    name: "WhatsApp (BD)",
    link: "https://wa.me/8801620353926",
    icon: faWhatsapp,
  },
];

const SocialMediaLinks = () => {
  const [hoveredPlatform, setHoveredPlatform] = useState(null);

  const handleMouseEnter = (platform: any) => {
    setHoveredPlatform(platform);
  };

  const handleMouseLeave = () => {
    setHoveredPlatform(null);
  };

  return (
    <div className="flex justify-around bg-gray-50 rounded-lg items-center h-20 max-h-80">
      {socialMediaLinks.map((socialMedia) => (
        <a
          key={socialMedia.name}
          href={socialMedia.link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center text-[#001580] rounded-full focus:outline-none"
          onMouseEnter={() => handleMouseEnter(socialMedia.name)}
          onMouseLeave={handleMouseLeave}
        >
          <FontAwesomeIcon
            icon={socialMedia.icon}
            className="text-[#001580] h-8 w-8 border-2 rounded-full p-2"
          />
          {hoveredPlatform === socialMedia.name && (
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 p-2 bg-white text-gray-800 rounded-lg shadow-md whitespace-nowrap">
              {socialMedia.name}
            </div>
          )}
        </a>
      ))}
    </div>
  );
};

export default SocialMediaLinks;
