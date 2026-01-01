import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faMapMarkerAlt,
  faUser,
  faEnvelope,
  faPhone,
  faBuilding,
  faCalendar,
  faBook,
} from "@fortawesome/free-solid-svg-icons";
import Contact3 from "@/components/contact/contact3";

export default function Example() {
  // Generate an array of years from 2020 to 2030
  const years = Array.from({ length: 11 }, (_, index) => 2020 + index);

  return (
    <div className="mx-auto max-w-7xl my-28 md:flex">
      {/* Left Section */}
      <div className="w-full md:w-1/2 mr-4 flex items-center">
        <div className="mx-auto">
          <div className="flex items-center text-gray-800 mt-4">
            <FontAwesomeIcon
              icon={faClock}
              className="text-blue-900 ml-8 text-3xl h-5 w-5"
            />
            <p className="font-bold text-md md:text-lg ml-2">
              In-Person 11:30 am TO 12:30 pm IST
            </p>
          </div>
          <h2 className="mt-6 text-2xl md:text-4xl leading-8 ml-16 font-extrabold tracking-tight text-blue-900">
            Are you ready to meet Falmouth University?
          </h2>
          <br />
          <div className="flex gap-x-3 text-gray-800 mt-2">
            <FontAwesomeIcon
              icon={faMapMarkerAlt}
              className="text-blue-900 ml-7 text-2xl h-5 w-5"
            />
            <p className="font-semibold text-lg ml-2">
            Level-4, Keari Plaza, Sat Masjid Road,
                  <br />
                  Dhanmondi-15, Dhaka-1209
            </p>
          </div>
        </div>
      </div>

      {/* Right Section with Centered Form */}
      <div className="w-full md:w-1/2 mt-4 md:mt-0 py-4 px-8 ">
        <Contact3 />
      </div>
    </div>
  );
}
