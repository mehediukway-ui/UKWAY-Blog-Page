import React, { useRef, useEffect } from "react";

function ScrollArrow() {
  const scrollContainerRef = useRef(null);
  const arrowPathRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // Check if scrollContainerRef is not null
      if (scrollContainerRef.current) {
        const scrollTop = scrollContainerRef.current.scrollTop;
        const totalScrollableHeight =
          scrollContainerRef.current.scrollHeight -
          scrollContainerRef.current.clientHeight;
        const pathLength = arrowPathRef.current.getTotalLength();
        const pathScrolled = (scrollTop / totalScrollableHeight) * pathLength;

        arrowPathRef.current.style.strokeDashoffset = pathLength - pathScrolled;
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial render

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const rows = [
    { imageUrl: "...", text: "Text 1" },
    { imageUrl: "...", text: "Text 2" },
    // Add more rows as needed
  ];

  return (
    <div className="scroll-container px-2 bg-green-500 relative overflow-y-scroll h-300">
      {" "}
      {/* Use Tailwind CSS classes */}
      {rows.map((row, index) => (
        <div
          key={index}
          className={`flex items-center mb-20 ${
            index % 2 === 0 ? "flex-row" : "flex-row-reverse"
          }`}
        >
          <div className="w-full bg-blue-400 lg:w-1/2">
            <img
              src={row.imageUrl}
              alt={`Image ${index + 1}`}
              className="mr-4"
            />
          </div>
          <div className="w-full bg-yellow-500 lg:w-1/2">
            <p>{row.text}</p>
          </div>
        </div>
      ))}
      <svg className="arrow  bg-red-300 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <path
          ref={arrowPathRef}
          stroke="#000"
          strokeWidth="2"
          strokeDasharray="100"
          strokeDashoffset="100"
          d="M50 10 L50 90"
        />
      </svg>
    </div>
  );
}

export default ScrollArrow;
