import React from "react";
import InfoIcon from "@mui/icons-material/Info";
import SchoolIcon from "@mui/icons-material/School";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import FlightIcon from "@mui/icons-material/Flight";

const items = [
  {
    title: "Consultation",
    icon: <InfoIcon />,
    details:
      "Our expert consultants are here to provide personalized guidance and support for your educational journey. We offer in-depth consultations to help you make informed decisions about your academic and career goals.",
  },
  {
    title: "Documentation",
    icon: <InfoIcon />,
    details:
      "Navigating the complex world of paperwork and documentation can be daunting. Let us take the hassle out of the process by assisting you with all the necessary paperwork, ensuring a smooth and stress-free experience.",
  },
  {
    title: "Interview Preparation",
    icon: <InfoIcon />,
    details:
      "Preparing for interviews is crucial when applying to universities. Our comprehensive interview preparation services will help you build confidence and excel in your university admission interviews.",
  },
  {
    title: "University Admission",
    icon: <SchoolIcon />,
    details:
      "Unlock your potential and gain admission to your dream university with our tailored admission services. We're dedicated to helping you secure a place at the institution that best fits your aspirations.",
  },
  {
    title: "Tuition Fees Payment",
    icon: <AccountBalanceWalletIcon />,
    details:
      "Managing tuition fees is essential for a worry-free academic journey. We offer convenient solutions for tuition fees payment, ensuring you can focus on your studies without financial stress.",
  },
  {
    title: "Visa Application",
    icon: <AssignmentIndIcon />,
    details:
      "Navigating the visa application process can be complex. Our dedicated team will assist you in every step, from filling out forms to preparing documents, to increase your chances of visa approval.",
  },
  {
    title: "Air Ticket",
    icon: <FlightIcon />,
    details:
      "We make travel arrangements seamless. Our team will help you book affordable and convenient air tickets, ensuring a smooth journey to your chosen destination.",
  },
  {
    title: "Pre-Departure Session",
    icon: <InfoIcon />,
    details:
      "Preparing for life abroad is essential. Our pre-departure sessions provide valuable insights and guidance, helping you adjust to your new environment with confidence.",
  },
  {
    title: "Airport Pickup",
    icon: <InfoIcon />,
    details:
      "Arriving in a new country can be overwhelming. We offer airport pickup services, ensuring a warm welcome and a smooth transition to your new home away from home.",
  },
  {
    title: "Accommodation",
    icon: <InfoIcon />,
    details:
      "Finding the right accommodation is vital for your comfort and safety. We offer a range of specialized accommodation options, ensuring you have a secure and enjoyable stay while studying abroad.",
  },
  {
    title: "Guardianship",
    icon: <InfoIcon />,
    details:
      "Your well-being is our priority. Our guardianship services provide peace of mind for both you and your family, ensuring you have support and guidance throughout your educational journey.",
  },
  // ... (other items)
];

const ServicesComponent = () => {
  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col justify-center sm:py-12">
      <h1 className="text-center font-bold text-[30px] py-6 text-[#000080]">
        Our Services
      </h1>
      <div className="py-3 sm:max-w-4xl sm:mx-auto w-full px-2 sm:px-0">
        <div className="relative text-gray-700 antialiased text-sm font-semibold">
          {/* Vertical bar running through the middle */}
          <div className="hidden sm:block w-1 bg-[#000080] absolute h-full left-1/2 transform -translate-x-1/2"></div>

          {/* Service items */}
          {items.map((item, index) => (
            <div
              key={index}
              className={`mt-12 sm:mt-0 ${
                index % 2 === 0
                  ? "justify-start sm:pr-8"
                  : "justify-end sm:pl-8"
              }`}
            >
              <div className="flex flex-col sm:flex-row items-center">
                <div
                  className={`flex w-full mx-auto items-center ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}
                >
                  <div className="w-full sm:w-1/2">
                    <div className="p-10 bg-white rounded shadow">
                      <span className="text-[#000080] text-xl py-2">
                        {item.title}
                      </span>
                      <p className="py-3">{item.details}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-full bg-white border-[#000080] border-2 sm:border-4 w-10 h-10 absolute left-1/2 -translate-y-4 sm:translate-y-0 transform -translate-x-1/2 flex items-center justify-center py-2">
                  {React.cloneElement(item.icon, {
                    style: { color: "#000080" },
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesComponent;
