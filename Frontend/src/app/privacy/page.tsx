import React from "react";

const PrivacyPage = () => {
  return (
    <>
      <div className="bg-gray-100 min-h-screen px-8">
        <div className=" mx-auto pt-8 px-4">
          <h1 className="text-3xl font-bold mb-6">
            Privacy &amp; Cookie Policy
          </h1>
          <p className="mb-4">
            {` This Privacy and Cookie Policy explains how UKWAY LTD ("we", "our",
            "us") collects, uses, and discloses personal information through our
            website at `}
            <a
              href="https://ukwayec.co.uk"
              className="text-blue-500 hover:underline"
            >
              https://ukwayec.co.uk
            </a>{" "}
            and in the course of our business operations.
          </p>
          <h2 className="text-xl font-bold mb-2">INFORMATION WE COLLECT</h2>
          <p className="mb-4">
            We may collect personal information such as your name, email
            address, contact details, country of residence, nationality, and
            information about your education qualifications, employment history,
            areas of interest when you:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Register on our website</li>
            <li>
              Use our services to study overseas like counselling, application
              assistance, visa assistance, etc.
            </li>
            <li>
              Purchase services like health insurance, accommodation
              arrangements, etc.
            </li>
            <li>Apply for visas through our visa application services</li>
          </ul>
          <h3 className="text-lg font-bold mb-2">
            The personal information we collect allows us to provide services to
            you such as:
          </h3>
          <ul className="list-disc pl-6 mb-4">
            <li>
              Assisting with overseas study opportunities and applications
            </li>
            <li>Providing relevant information on study options</li>
            <li>
              Presenting you as a candidate to preferred education institutions
            </li>
            <li>
              Facilitating health insurance, accommodation, visa applications,
              etc.
            </li>
            <li>General customer service and responding to enquiries</li>
          </ul>
          <p className="mb-4">
            We may also collect sensitive information like racial/ethnic origin,
            health/medical information if required for services like visa
            applications.
          </p>
        </div>

        <div className=" mx-auto py-8 px-4">
          <h2 className="text-2xl font-bold mb-4">
            HOW WE USE AND DISCLOSE INFORMATION
          </h2>
          <p className="mb-4">
            We use your personal information only for the purposes for which it
            was collected. This may include using it to:
          </p>
          <ul className="list-disc ml-8 mb-4">
            <li>Provide our services to you related to overseas education</li>
            <li>
              Communicate with education institutions, visa agencies, etc. on
              your behalf
            </li>
            <li>Conduct research and analytics</li>
            <li>Respond to enquiries and provide customer support</li>
            <li>
              Market our services directly to you (you can opt-out anytime)
            </li>
          </ul>
          <p className="mb-4">
            We may disclose your personal information to overseas recipients
            such as education institutions, visa agencies, testing centres, etc.
            located outside your home country if necessary to provide the
            services you requested.
          </p>
          <p className="mb-4">
            Your information may be transferred to servers in other countries
            like Australia, UK, Canada, US solely as required for our business
            operations and to provide services to you. Appropriate safeguards
            are in place for such transfers.
          </p>
        </div>

        <div className=" mx-auto  px-4">
          <h2 className="text-2xl font-bold mb-4">
            DATA RETENTION AND SECURITY
          </h2>
          <p className="mb-4">
            We retain your personal information only as long as necessary for
            the purposes it was provided, or to comply with legal requirements,
            typically up to 7 years after your last activity with us.
          </p>
          <p className="mb-4">
            We use reasonable technical, administrative and physical security
            measures to protect your personal information from unauthorised
            access or disclosure. However, no method of transmission over the
            Internet or storage is 100% secure.
          </p>
          <h2 className="text-2xl font-bold mb-4">YOUR RIGHTS</h2>
          <p className="mb-4">
            You have the right to access, correct, delete or restrict processing
            of your personal information held by us, as well as the right to
            object to processing and data portability, subject to legal
            requirements.
          </p>
          <p className="mb-4">
            To exercise these rights or withdraw consent for data processing,
            please contact our Privacy Officer at{" "}
            <a href="mailto:regionalsa@ukwayec.co.uk" className="text-blue-600">
              regionalsa@ukwayec.co.uk
            </a>
            . We may need to verify your identity before processing such
            requests.
          </p>
          <p className="mb-4">
            You can also lodge a complaint with the supervisory authority if you
            believe your rights have been violated.
          </p>
        </div>
        <div className=" mx-auto py-8 px-4">
          <h2 className="text-2xl font-bold mb-4">COOKIES</h2>
          <p className="mb-4">
            Our website uses 1st party and 3rd party cookies and similar
            tracking technologies to enhance your experience and collect usage
            data, which may include personal information.
          </p>
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th className="border border-gray-400 px-4 py-2">
                  3rd Party Name
                </th>
                <th className="border border-gray-400 px-4 py-2">Type</th>
                <th className="border border-gray-400 px-4 py-2">
                  Additional Information
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-400 px-4 py-2">
                  Google Analytics
                </td>
                <td className="border border-gray-400 px-4 py-2">
                  Performance & Statistics Cookies
                </td>
                <td className="border border-gray-400 px-4 py-2">
                  {`  Non-personal information used to track a visitor's route through
                the website. This is used to improve the website.`}
                </td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2">Google Ads</td>
                <td className="border border-gray-400 px-4 py-2">
                  Marketing & Advertisement Cookies
                </td>
                <td className="border border-gray-400 px-4 py-2">
                  We utilize the online advertising services of the third-party
                  companies listed on the left, and each of their sites may set
                  cookies to help identify which adverts are clicked
                  on/interacted with.
                </td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2">
                  Sign In With Google
                </td>
                <td className="border border-gray-400 px-4 py-2">
                  Necessary Cookies
                </td>
                <td className="border border-gray-400 px-4 py-2">
                  We utilize Sign In With Google on this website to facilitate
                  your online experience. Sign In With Google makes limited use
                  of cookies.
                </td>
              </tr>
            </tbody>
          </table>
          <h2 className="text-2xl font-bold py-4 ">UPDATES TO THIS POLICY</h2>
          <p className="mb-4">
            We may update this Privacy and Cookie Policy from time to time. The
            latest version will be posted on our website. We recommend you
            review it regularly.
          </p>
          <h2 className="text-2xl font-bold mb-4">CONTACT</h2>
          <p className="mb-2">
            If you have any questions about this policy or our privacy
            practices, please contact our Privacy Officer at:
          </p>
          <p className="mb-2">
            UKWAY LTD
            <br />
            1st Floor, Unit 1-3
            <br />
            Dumballs Road
            <br />
            Cardiff, CF10 5FG
            <br />
            United Kingdom
            <br />
            Email:{" "}
            <a href="mailto:regionalsa@ukwayec.co.uk" className="text-blue-600">
              regionalsa@ukwayec.co.uk
            </a>
            <br />
            Phone: +447740599577
          </p>
        </div>
      </div>
    </>
  );
};

export default PrivacyPage;
