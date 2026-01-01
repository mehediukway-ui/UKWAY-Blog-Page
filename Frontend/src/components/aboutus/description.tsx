const AboutUs = [
  {
    heading: "Our Mission",
    description: `We're here to guide students every step of the way on their journey to study in the UK, USA, Australia and Canada. With our help and British Council certification, we'll make understanding international education a breeze, ensuring students are ready for their academic and cultural journey in the UK, USA, Australia and Canada.`,
  },
  {
    heading: "Our Vision",
    desciption: `We aim to be the go-to choice for students looking to study in the UK, USA, Australia and Canada, known for our dedication to student success, understanding of cross-cultural education, and helping create global citizens armed with British educational excellence. We dream of a future where our students make a positive mark on the world, fuelled by the knowledge and perspectives they've gained from studying abroad.`,
  },
  {
    heading: "Our Values",
    menu: [
      {
        title: "Excellence in Guidance",
        description: `We promise to give you top-notch advice and support, helping you make the best decisions for your UK education journey.`,
      },
      {
        title: "Cultural Sensitivity and Inclusivity",
        description: `We celebrate South Asian cultures and work hard to make sure our services are respectful, inclusive, and specially designed for each student's needs and dreams.`,
      },
      {
        title: "Integrity and Transparency",
        description: `Trust and honesty are everything to us. We're committed to giving you clear, straightforward information every step of the way.`,
      },
      {
        title: "Personal Growth and Development",
        description: `We believe in the power of education to change lives, not just academically but personally, as students embrace new cultures and ideas.`,
      },
      {
        title: "Collaboration and Community",
        description: `Building a supportive community among our students and partners is key. We encourage working together, learning from each other, and creating a network that goes beyond the classroom.`,
      },
      {
        title: "Innovation and Adaptability",
        description: `As the world of education changes, we're always learning and improving our services to make sure we're meeting your needs and helping you stay ahead in the global job market.`,
      },
    ],
  },
];

const Description = () => {
  return (
    <div className="w-full flex flex-col pt-8 md:px-8 px-4 gap-2 md:gap-4 justify-center items-center">
      <div className="w-full text-lg text-primaryColor mt-2 max-w-[1000px] italic text-center leading-[30px] py-5">
        {`In a world brimming with potential, where education is the key to unlocking unprecedented opportunities, UK Way stands as your steadfast ally. Born from a deep-seated belief in the transformative power of British education, we are not just consultants; we are your personal navigators in the journey of a lifetime.`}
      </div>
      <hr className="w-full" />
      {/* text image list */}
      {/* 1 */}
      <div className="w-full flex flex-col gap-[60px] md:gap-[100px] my-[40px]">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 justify-center gap-[30px] md:gap-[50px]">
          <div className="gap-y-4 flex flex-col leading-8 w-full">
            <h3 className="text-3xl font-bold mt-2 text-primaryColor">
              {AboutUs[0].heading}
            </h3>
            <p className="text-md text-black mt-2 text-justify">
              {AboutUs[0].description}
            </p>
          </div>
          <div className="w-full px-[3%] py-0 md:py-[8px]">
            <img
              src="/aboutus/Our Mission.png"
              alt="our mission"
              className="rounded-[10px] shadow-lg"
            />
          </div>
        </div>
        {/* 2 */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 justify-center gap-[50px]">
          <h3 className="text-3xl font-bold md:hidden mt-2 text-primaryColor">
            {AboutUs[1].heading}
          </h3>
          <div className="w-full flex items-center px-[3%] py-[8px]">
            <img
              src="/aboutus/Our Vision.png"
              alt="hello"
              className="rounded-[10px] shadow-lg"
            />
          </div>
          <div className="gap-y-4 flex flex-col leading-8 w-full">
            <h3 className="text-3xl hidden md:block font-bold mt-2 text-primaryColor">
              {AboutUs[1].heading}
            </h3>
            <p className="text-md text-black mt-2 text-justify">
              {AboutUs[1].desciption}
            </p>
          </div>
        </div>
        {/* 3 */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 justify-center gap-[50px]">
          <div className="gap-y-4 flex flex-col leading-8 w-full">
            <h3 className="text-3xl font-bold mt-2 text-primaryColor">
              {AboutUs[2].heading}
            </h3>
            <h4 className="text-xl font-semibold mt-2 text-primaryColor">
              {"Excellence in Guidance"}
            </h4>
            <p className="text-md text-black mt-2 text-justify">
              {`We promise to give you top-notch advice and support, helping you make the best decisions for your UK education journey.`}
            </p>
            <h4 className="text-xl font-semibold mt-2 text-primaryColor">
              {"Cultural Sensitivity and Inclusivity"}
            </h4>
            <p className="text-md text-black mt-2 text-justify">
              {`We celebrate South Asian cultures and work hard to make sure our services are respectful, inclusive, and specially designed for each student's needs and dreams.`}
            </p>
            <h4 className="text-xl font-semibold mt-2 text-primaryColor">
              {"Integrity and Transparency"}
            </h4>
            <p className="text-md text-black mt-2 text-justify">
              {`Trust and honesty are everything to us. We're committed to giving you clear, straightforward information every step of the way.`}
            </p>
          </div>
          <div className="w-full px-[3%] py-[8px] flex flex-col gap-5">
            <img
              src="/aboutus/Our Values.png"
              alt="our values"
              className="rounded-[10px] shadow-lg"
            />
          </div>
        </div>
        {/* 4 */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 justify-center gap-[50px]">
          <div className="w-full px-[3%] py-[8px] hidden flex-col md:flex gap-5">
            <img
              src="/aboutus/Personal Growth and Development.png"
              alt="Personal Growth and Development"
              className="rounded-[10px] shadow-lg"
            />
          </div>
          <div className="gap-y-4 flex flex-col leading-8 w-full">
            {/* <h3 className="text-3xl font-bold mt-2 text-primaryColor">
              {AboutUs[2].heading}
            </h3> */}
            <h3 className="text-3xl hidden md:block font-bold mt-2 text-primaryColor">
              {"Personal Growth and Development"}
            </h3>
            <p className="text-md text-black mt-2 text-justify">
              {`We believe in the power of education to change lives, not just academically but personally, as students embrace new cultures and ideas.`}
            </p>
            <h4 className="text-xl font-semibold mt-2 text-primaryColor">
              {"Collaboration and Community"}
            </h4>
            <p className="text-md text-black mt-2 text-justify">
              {`Building a supportive community among our students and partners is key. We encourage working together, learning from each other, and creating a network that goes beyond the classroom.`}
            </p>
            <h4 className="text-xl font-semibold mt-2 text-primaryColor">
              {"Innovation and Adaptability"}
            </h4>
            <p className="text-md text-black mt-2 text-justify">
              {`As the world of education changes, we're always learning and improving our services to make sure we're meeting your needs and helping you stay ahead in the global job market.`}
            </p>
          </div>
          <div className="w-full px-[3%] py-[8px] flex flex-col md:hidden gap-5">
            <img
              src="/office/class1.jpg"
              alt="Ukway team"
              className="rounded-[10px] shadow-lg"
            />
          </div>
        </div>
      </div>
      <div className="w-full text-lg text-primaryColor mt-2 max-w-[1000px] italic text-center leading-[30px] py-5">
        {`Dive into the world of UKWay, where your British educational journey begins. Let us be the bridge to not just a degree, but a brighter, more promising future.`}
      </div>
    </div>
  );
};

export default Description;
