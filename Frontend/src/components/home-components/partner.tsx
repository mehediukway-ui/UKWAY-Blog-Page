import Link from "next/link";

export default function Partners() {
  const partnerLinks = [
    {
      src: "/partner_university_logo/Canterbury.png",
      alt: "Canterbury",
      href: "https://www.canterbury.ac.uk",
    },
    {
      src: "/partner_university_logo/Winchester.png",
      alt: "Winchester",
      href: "https://www.winchester.ac.uk",
    },
    {
      src: "/partner_university_logo/Fleming_Toronto.png",
      alt: "Fleming College Toronto",
      href: "https://www.flemingcollegetoronto.ca",
    },
    {
      src: "/partner_university_logo/South_Wales.png",
      alt: "South Wales",
      href: "https://www.southwales.ac.uk",
    },
    {
      src: "/partner_university_logo/St.Andrews.png",
      alt: "St. Andrews Cambridge",
      href: "https://www.standrewscambridge.co.uk",
    },
  ];

  return (
    <div className="w-full flex flex-col mt-[80px] gap-4">
      <div className="w-full py-5">
        <p className="text-3xl font-bold tracking-tight text-[#001580] lg:text-center">
          Our Partners
        </p>
      </div>
      <div className="w-full flex flex-col md:flex-row items-center justify-between bg-[#F3F4F6] p-1 md:p-10">
        {partnerLinks.map((link, index) => (
          <div
            key={index}
            className=" p-3 hover:scale-105 transition-transform duration-150"
          >
            <Link href={link.href}>
              <img
                className="h-[70px] md:h-[100px] w-auto "
                src={link.src}
                alt={link.alt}
                width={158}
                height={48}
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
