import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0B0712", panel: "#150E20", violet: "#A855F7", pink: "#EC4899", mist: "#F5F0FA" },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
      backgroundImage: { brand: "linear-gradient(120deg,#A855F7,#EC4899)" },
    },
  },
  plugins: [],
};
export default config;
