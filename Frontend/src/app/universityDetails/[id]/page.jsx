"use client";
import React, { useState, useEffect } from "react";
import HeroSection from "../HeroSection";
import UniversityDetails from "../UniversityDetails";
import axios from "../../../utils/axios";
import Loader from "../../../components/loader/loader";
import WhyApplyThroughUs from "../WhyApplyThroughUs";
import ExpertGuidance from "@/components/hero/expertguidance";
const UniversityDetailsPage = ({ params }) => {
  const [universityData, setUniversityData] = useState(null);
  const { id } = params;
  useEffect(() => {
    const fetchUniversityData = async () => {
      try {
        const response = await axios.get(`/university/${id}`);
        const fetchedUniversityData = response.data;
        setUniversityData(fetchedUniversityData);
      } catch (error) {
        console.error("Error fetching university data:", error);
        setUniversityData(null);
      }
    };

    if (!universityData) {
      fetchUniversityData();
    }
  });

  if (!universityData) {
    return <Loader />;
  }

  return (
    <div className="">
      <HeroSection
        universityImage={universityData.universityImage}
        universityName={universityData.universityName}
      />
      <UniversityDetails universityData={universityData} />
      <WhyApplyThroughUs universityName={universityData.universityName} />
      <ExpertGuidance />
    </div>
  );
};

export default UniversityDetailsPage;
