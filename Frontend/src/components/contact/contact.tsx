import {
  BuildingOffice2Icon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import ExpertGuidance from "../hero/expertguidance";

export default function Example() {
  return (
    <>
      <div className=" flex md:flex-row items-center flex-col ">
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold tracking-tight text-[#000080]">
            Get in touch
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Connect with our leading education agency in Bangladesh,
            specializing in guiding students to pursue higher studies in the UK,
            US, and Canada. Your gateway to top universities and a bright
            academic future awaits!
          </p>
          <dl className="mt-10 space-y-4 text-base leading-7 text-gray-600">
            <div className="flex gap-x-4 align-middle">
              <dt className="flex-none">
                <span className="sr-only">Address</span>
                <BuildingOffice2Icon
                  className="h-7 w-6 text-[#000080]"
                  aria-hidden="true"
                />
              </dt>
              <dd>
                Level-4, Keari Plaza, Sat Masjid Road,
                <br />
                Dhanmondi-15, Dhaka-1209
              </dd>
            </div>
            <div className="flex gap-x-4">
              <dt className="flex-none">
                <span className="sr-only">Telephone</span>
                <PhoneIcon
                  className="h-7 w-6 text-[#000080]"
                  aria-hidden="true"
                />
              </dt>
              <dd>
                <a className="hover:text-gray-900" href="tel:+1 (555) 234-5678">
                  +880 1620 353926
                </a>
              </dd>
            </div>
            <div className="flex gap-x-4">
              <dt className="flex-none">
                <span className="sr-only">Email</span>
                <EnvelopeIcon
                  className="h-7 w-6 text-[#000080]"
                  aria-hidden="true"
                />
              </dt>
              <dd>
                <a
                  className="hover:text-gray-900"
                  href="mailto:hello@example.com"
                >
                  regionalsa@ukwayec.co.uk
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="w-full md:w-1/2">
          <ExpertGuidance />
        </div>
      </div>
    </>
  );
}
