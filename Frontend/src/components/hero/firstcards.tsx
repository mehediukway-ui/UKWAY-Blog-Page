"use client";
import { useInView } from "react-intersection-observer";

export default function FirstCards() {
  const [ref, inView] = useInView({
    triggerOnce: true,
  });
  return (
    <div
      className={`pt-6 sm:pt-16 max-w-5xl mx-auto transform transition-all duration-500 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
      ref={ref}
    >
      {/* <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Trusted by developers from over 80 planets
            </h2>
            <p className="mt-3 text-xl text-gray-500 sm:mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus repellat laudantium.
            </p>
          </div>
        </div> */}
      <div className="mt-10 pb-12 sm:pb-16">
        <div className="relative">
          <div className="absolute inset-0 h-1/2" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <dl className="rounded-lg shadow-xs sm:grid sm:grid-cols-3">
                {/* <a href="contact" className="hover:bg-gradient-to-b hover:from-blue-900 hover:to-primaryColor hover:cursor-pointer transition ease-in-out duration-1000 flex flex-col border-b border-gray-100 p-6 text-center sm:border-0 sm:border-r">
                  <dt className="order-2 mt-3 text-md leading-6 text-secondaryColor flex items-center justify-around">
                    <img src="british-council.png" width="70" /> &nbsp;
                    <img
                      src="https://asset.brandfetch.io/id0rFgwq-I/idPR-UVe3Z.png"
                      width="70"
                    />{" "}
                    <span>&nbsp; Certified</span>
                  </dt>
                  <dd className="order-1 text-2xl font-semibold tracking-tight text-tertiaryColor flex items-center justify-around">
                    <img src="question.png" width="40" />
                    &nbsp;Why UKWAY?
                  </dd>
                </a> */}
                <a href="contact" className="rounded-tl-lg rounded-bl-lg bg-gradient-to-b from-blue-900 to-primaryColor hover:bg-gradient-to-b hover:from-blue-900 hover:to-primaryColor hover:cursor-pointer transition ease-in-out duration-500 transform hover:-translate-y-3 hover:shadow-2xl flex flex-col border-b border-t border-gray-100 p-6 text-center sm:border-0 sm:border-l sm:border-r">
                  <dt className="order-2 mt-6 text-md leading-6 text-secondaryColor">
                    {" "}
                    <span>British Council and ICEF Certified!</span>
                  </dt>
                  <dd className="order-1 text-2xl font-semibold tracking-tight text-tertiaryColor flex items-center justify-around">
                  <img src="question.png" width="50" />
                    &nbsp;Why UKWAY?
                  </dd>
                </a>
                <a href="contact" className="bg-gradient-to-b from-blue-900 to-primaryColor hover:bg-gradient-to-b hover:from-blue-900 hover:to-primaryColor hover:cursor-pointer transition ease-in-out duration-500 transform hover:-translate-y-3 hover:shadow-2xl flex flex-col border-b border-t border-gray-100 p-6 text-center sm:border-0 sm:border-l sm:border-r">
                  <dt className="order-2 mt-6 text-md leading-6 text-secondaryColor">
                    {" "}
                    <span>Get started on your journey</span>
                  </dt>
                  <dd className="order-1 text-2xl font-semibold tracking-tight text-tertiaryColor flex items-center justify-around">
                    <img
                      src="https://www.medicare.gov/sites/default/files/styles/large/public/2021-08/eligibility-date.png"
                      width="50"
                    />{" "}
                    &nbsp; Consultation
                  </dd>
                </a>
                <a href="contact" className="rounded-tr-lg rounded-br-lg bg-gradient-to-b from-blue-900 to-primaryColor hover:bg-gradient-to-b hover:from-blue-900 hover:to-primaryColor hover:cursor-pointer transition ease-in-out duration-500 transform hover:-translate-y-3 hover:shadow-2xl flex flex-col border-b border-t border-gray-100 p-6 text-center sm:border-0 sm:border-l sm:border-r">
                  <dt className="order-2 mt-6 text-sm leading-6 text-secondaryColor">
                    {" "}
                    <span>For your desired course and country</span>
                  </dt>
                  <dd className="order-1 text-2xl font-semibold tracking-tight text-tertiaryColor flex items-center justify-around">
                    <img
                      src="https://ottawa-worldskills.org/wp-content/uploads/2022/12/check-mark-4.png"
                      width="50"
                    />{" "}
                    &nbsp; Check Eligibility
                  </dd>
                </a>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
