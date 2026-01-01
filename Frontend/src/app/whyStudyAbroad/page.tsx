import { Collapse } from "antd";
import { CollapseProps } from "antd/lib";

const data = [
  {
    heading: "1. World-Class Education:",
    content:
      "Institutions in the UK, USA, and Canada are renowned for their high academic standards, innovative teaching methods, and cutting-edge research facilities. Degrees from these countries are highly valued globally, offering a competitive edge in the job market.",
  },
  {
    heading: "2. Diverse Course Options:",
    content:
      "These countries offer a wide array of courses and specializations that might not be available in their home countries. This diversity allows students to tailor their education to their interests and career goals.",
  },
  {
    heading: "3. Improved Language Skills:",
    content:
      "For many, studying in an English-speaking country is an opportunity to master the language. Proficiency in English is often a significant advantage in the global job market, especially for careers in business, technology, and academia.",
  },
  {
    heading: "4. Cultural Exposure:",
    content:
      "Living and studying in a foreign country offers invaluable exposure to different cultures, enhancing personal growth and developing a global mindset. This is particularly appealing for students from developing countries looking to broaden their perspectives.",
  },
  {
    heading: "5. Career Opportunities:",
    content:
      "Graduating from a prestigious institution in these countries can open doors to international career opportunities. Employers often view international education as a sign of adaptability, independence, and an understanding of global markets.",
  },
  {
    heading: "6. Research and Innovation:",
    content:
      "The UK, USA, and Canada are at the forefront of research and innovation, providing students with the chance to work alongside leading academics and industry professionals on cutting-edge projects.",
  },
  {
    heading: "7. Quality of Life:",
    content:
      "These countries offer a high standard of living, with access to advanced healthcare, safety, and numerous recreational activities. This is often a significant draw for students from countries where such benefits are not as readily available.",
  },
  {
    heading: "8. Networking Opportunities:",
    content:
      "Studying abroad provides the chance to build a diverse network of contacts, including fellow students, academics, and industry professionals. These connections can be invaluable for future career prospects.",
  },
  {
    heading: "9. Scholarship and Financial Aid Opportunities:",
    content:
      "Many institutions in these countries offer scholarships and financial aid specifically for international students, making higher education more accessible to those from less affluent backgrounds.",
  },
  {
    heading: "10. Pathway to Immigration:",
    content:
      "For some, studying in the UK, USA, or Canada is a step towards permanent residency in these countries. Graduates often have opportunities to work post-graduation, leading to potential permanent settlement and citizenship.",
  },
];

const IndexPage: React.FC = () => {
  const items: CollapseProps["items"] = data.map((item, index) => ({
    key: `${index + 1}`,
    label: (
      <h2 className="font-bold text-primaryColor text-[1.1rem]">
        {item.heading}
      </h2>
    ),
    children: <p className="text-[#3B3838] text-[16px] ">{item.content}</p>,
  }));

  return (
    <>
      <img
        src="/WhyStudyAbroad.png"
        width={1000}
        height={1000}
        // layout="responsive"
        alt="study abroad agency in Bangladesh"
        className="w-full h-auto object-cover"
      />
      <div className="max-w-[1100px] w-full flex flex-col mx-auto mb-12 p-8">
        <div className="w-full flex flex-col">
          <h1
            className="before:content-[attr(data-content)] visually-hidden"
            data-content="Why Study Abroad?"
          ></h1>

          <h2 className="w-full my-12 text-2xl md:text-4xl font-bold tracking-tight text-primaryColor">{`Pave Your Path to Success with UK Way's Global Pathway`}</h2>
          <div className="text-justify">{`Venture on an educational journey with UK Way, which opens the door to a world of opportunities, where the blend of world-class education, diverse course options, and unparalleled career prospects awaits. Imagine immersing yourself in the innovation hubs of the UK, USA, and Canada—countries celebrated for their academic excellence and cutting-edge research facilities. With UK Way, you're not just earning a degree; you're gaining a competitive edge in the global job market, mastering English language skills, and embracing cultural diversity. Our commitment is to guide you towards not just academic success but a transformative personal and professional growth journey. From scholarships to potential pathways to immigration, UK Way is your partner in navigating the vast possibilities of a global education, setting the stage for a vibrant future.`}</div>
        </div>
        <div className="mt-[30px] w-full text-left my-6 text-xl font-bold tracking-tight text-primaryColor">{`Top 10 Benefits of Studying Abroad`}</div>
        <Collapse
          items={items}
          defaultActiveKey={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}
        />
      </div>
    </>
  );
};

export default IndexPage;
