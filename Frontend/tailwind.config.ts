import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Rubik", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "looping-bg":
          "url('https://images.leverageedu.com/homepage/footer-background.png')",
      },
      animation: {
        "ltr-linear-infinite": "ltr-linear-infinite 5s linear infinite",
      },
      keyframes: {
        "ltr-linear-infinite": {
          "0%": { "background-position": "0vw 0vw" },
          "100%": { "background-position": "-100vw 0vw" },
        },
      },
      colors: {
        white: "#FFFFFF",
        primaryColor: "#001580",
        lightGray: "#FEFEFE",
        // secondaryColor: '#9EAFB7',
        secondaryColor: "white",
        tertiaryColor: "#ffd100",
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
export default config;
