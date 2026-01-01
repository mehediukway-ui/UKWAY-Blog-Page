"use client";
import React from "react";
import ContactComponent from "@/components/contact/contact";
import Map from "@/components/map/map";
import ContactHero from "../../components/contact/contacthero";
import Type from "../../components/contact/type";
import Social from "../../components/contact/social";
function Contact() {
  return (
    <>
      <h1 className="visually-hidden">Contact Us</h1>
      <ContactHero />
      <div className="max-w-7xl mx-4 md:mx-auto ">
        <Type />
        <ContactComponent />
        <div className="contact-map w-full mb-10">
          <iframe
            src="https://maps.google.com/maps?q=keari%20plaza&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
            className="w-full min-h-[350px] "
          ></iframe>
        </div>
      </div>
      <Social />
    </>
  );
}

export default Contact;
