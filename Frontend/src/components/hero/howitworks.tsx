import Slider from "react-slick";

const stats = [
  { id: 1, name: "Creators on the platform", value: "8,000+" },
  { id: 2, name: "Flat platform fee", value: "3%" },
  { id: 3, name: "Uptime guarantee", value: "99.9%" },
  // { id: 4, name: 'Paid out to creators', value: '$70M' },
];

export default function HowItWorks() {
  const settings = {
    dots: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow: <></>,
    nextArrow: <></>,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
          variablewidth: false,
        },
      },
    ],
  };
  return (
    <div className="py-12 sm:py-18">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto lg:max-w-none">
          {/* <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Trusted by creators worldwide
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Lorem ipsum dolor sit amet consect adipisicing possimus.
              </p>
            </div> */}
          <div className="mt-16 gap-10 rounded-2xl text-center w-full">
            {/* {stats.map((stat) => ( */}
            {/* <div key={stat.id} className="flex flex-col bg-gray-400/5 p-8"> */}
            <Slider {...settings}>
              <div className="flex-shrink-0 m-6 relative overflow-hidden bg-indigo-200 rounded-lg max-w-xs shadow-lg hover:shadow-lg hover:bg-indigo-300 hover:scale-105 hover:text-primaryColor transition ease-in-out duration-300">
                <div className="relative text-white px-6 mt-6">
                  <span className="block font-semibold text-xl">Why UKWAY</span>
                </div>
                <svg
                  className="absolute bottom-0 left-0 mb-8 hover:scale-75"
                  viewBox="0 0 375 283"
                  fill="none"
                  style={{ transform: "scale(1.5)", opacity: 0.1 }}
                >
                  <rect
                    x="159.52"
                    y="175"
                    width="152"
                    height="152"
                    rx="8"
                    transform="rotate(-45 159.52 175)"
                    fill="white"
                  />
                  <rect
                    y="107.48"
                    width="152"
                    height="152"
                    rx="8"
                    transform="rotate(-45 0 107.48)"
                    fill="white"
                  />
                </svg>
                <div className="relative px-10 flex items-center justify-center">
                  <div
                    className="block absolute w-48 h-48 bottom-0 left-0 -mb-24 ml-3"
                    style={{
                      background: "radial-gradient(black, transparent 60%)",
                      transform: "rotate3d(0, 0, 1, 20deg) scale3d(1, 0.6, 1)",
                      opacity: 0.2,
                    }}
                  ></div>
                  <img
                    className="relative w-40"
                    src="british-council.png"
                    alt=""
                  />
                </div>
                <div className="relative text-white px-6 pb-6 mt-6">
                  <div className="text-center">
                    <span className="block text-lg">
                      British Council Certified
                    </span>
                    {/* <span className="bg-white rounded-full text-orange-500 text-xs font-bold px-3 py-2 leading-none flex items-center">
                      $36.00
                    </span> */}
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 m-6 relative overflow-hidden bg-teal-500 rounded-lg max-w-xs shadow-lg">
                <svg
                  className="absolute bottom-0 left-0 mb-8"
                  viewBox="0 0 375 283"
                  fill="none"
                  style={{ transform: "scale(1.5)", opacity: 0.1 }}
                >
                  <rect
                    x="159.52"
                    y="175"
                    width="152"
                    height="152"
                    rx="8"
                    transform="rotate(-45 159.52 175)"
                    fill="white"
                  />
                  <rect
                    y="107.48"
                    width="152"
                    height="152"
                    rx="8"
                    transform="rotate(-45 0 107.48)"
                    fill="white"
                  />
                </svg>
                <div className="relative pt-10 px-10 flex items-center justify-center">
                  <div
                    className="block absolute w-48 h-48 bottom-0 left-0 -mb-24 ml-3"
                    style={{
                      background: "radial-gradient(black, transparent 60%)",
                      transform: "rotate3d(0, 0, 1, 20deg) scale3d(1, 0.6, 1)",
                      opacity: 0.2,
                    }}
                  ></div>
                  <img
                    className="relative w-40"
                    src="https://user-images.githubusercontent.com/2805249/64069998-305de300-cc9a-11e9-8ae7-5a0fe00299f2.png"
                    alt=""
                  />
                </div>
                <div className="relative text-white px-6 pb-6 mt-6">
                  <span className="block opacity-75 -mb-1">Outdoor</span>
                  <div className="flex justify-between">
                    <span className="block font-semibold text-xl">
                      Monstera
                    </span>
                    <span className="bg-white rounded-full text-teal-500 text-xs font-bold px-3 py-2 leading-none flex items-center">
                      $45.00
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 m-6 relative overflow-hidden bg-purple-500 rounded-lg max-w-xs shadow-lg">
                <svg
                  className="absolute bottom-0 left-0 mb-8"
                  viewBox="0 0 375 283"
                  fill="none"
                  style={{ transform: "scale(1.5)", opacity: 0.1 }}
                >
                  <rect
                    x="159.52"
                    y="175"
                    width="152"
                    height="152"
                    rx="8"
                    transform="rotate(-45 159.52 175)"
                    fill="white"
                  />
                  <rect
                    y="107.48"
                    width="152"
                    height="152"
                    rx="8"
                    transform="rotate(-45 0 107.48)"
                    fill="white"
                  />
                </svg>
                <div className="relative pt-10 px-10 flex items-center justify-center">
                  <div
                    className="block absolute w-48 h-48 bottom-0 left-0 -mb-24 ml-3"
                    style={{
                      background: "radial-gradient(black, transparent 60%)",
                      transform: "rotate3d(0, 0, 1, 20deg) scale3d(1, 0.6, 1)",
                      opacity: 0.2,
                    }}
                  ></div>
                  <img
                    className="relative w-40"
                    src="https://user-images.githubusercontent.com/2805249/64069899-8bdaa180-cc97-11e9-9b19-1a9e1a254c18.png"
                    alt=""
                  />
                </div>
                <div className="relative text-white px-6 pb-6 mt-6">
                  <span className="block opacity-75 -mb-1">Outdoor</span>
                  <div className="flex justify-between">
                    <span className="block font-semibold text-xl">
                      Oak Tree
                    </span>
                    <span className="bg-white rounded-full text-purple-500 text-xs font-bold px-3 py-2 leading-none flex items-center">
                      $68.50
                    </span>
                  </div>
                </div>
              </div>
              {/* <a href="#" className="group relative block bg-white rounded-lg shadow-xl border-t">
                <img
                  alt="Developer"
                  src="british-council.png"
                  className="absolute inset-0 h-full w-full object-cover opacity-25 transition-opacity group-hover:opacity-15"
                />

                <div className="relative p-4 sm:p-6 lg:p-8">
                  <p className="text-sm font-medium uppercase tracking-widest text-tertiaryColor">
                    Why
                  </p>

                  <p className="text-xl font-bold text-primaryColor sm:text-2xl">
                    UKWAY?
                  </p>

                  <div className="mt-12 sm:mt-18">
                    <div className="translate-y-8 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-sm text-black">
                        British Council and IECF certified!
                      </p>
                    </div>
                  </div>
                </div>
              </a> */}
              {/* <div className="flex flex-col bg-white shadow-sm border h-[275px] border-gray-300 p-8 rounded-md hover:shadow-lg hover:scale-105 transition ease-in-out duration-300">
                <dd className="order-first text-xl font-semibold tracking-tight text-gray-900">
                  Why UKWAY?
                </dd>
                <div
                  className="flex justify-around -gap-10 mt-5 sm:h-2/3"
                  style={{ alignItems: "center" }}
                >
                  <img src="british-council-1.svg" className="w-2/5 h-auto" />
                  <img
                    src="https://asset.brandfetch.io/id0rFgwq-I/idPR-UVe3Z.png"
                    className="w-2/5 h-1/3"
                  />
                </div>
                <dt className="text-sm font-semibold leading-6 text-gray-600">
                  British Council & ICEF Certified!
                </dt>
              </div>
              ))}
              <div className="flex flex-col bg-white shadow-sm border h-[275px] border-gray-300 p-8 rounded-md hover:shadow-lg hover:scale-105 transition ease-in-out duration-300">
                <dd className="order-first text-xl font-semibold tracking-tight text-gray-900">
                  Book a Consultation
                </dd>
                <div className="flex justify-around -gap-10 mt-5 sm:h-2/3">
                  <img
                    src="https://www.medicare.gov/sites/default/files/styles/large/public/2021-08/eligibility-date.png"
                    className="w-1/2"
                  />
                </div>
                <dt className="text-sm font-semibold leading-6 text-gray-600">
                  Book a consultation with us to get started on your journey.
                </dt>
              </div>
              <div className="flex flex-col bg-white shadow-sm border h-[275px] border-gray-300 p-8 rounded-md hover:shadow-lg hover:scale-105 transition ease-in-out duration-300">
                <dd className="order-first text-xl font-semibold tracking-tight text-gray-900">
                  Check Eligiliclity
                </dd>
                <div className="flex justify-around -gap-10 mt-5 sm:h-2/3">
                  <img
                    src="https://ottawa-worldskills.org/wp-content/uploads/2022/12/check-mark-4.png"
                    className="w-1/2"
                  />
                </div>
                <dt className="text-sm font-semibold leading-6 text-gray-600">
                  Check your eligibility for your desired course and country.
                </dt>
              </div> */}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
}
