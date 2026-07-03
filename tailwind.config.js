/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ink: "#14110F",
        paper: "#F7F5F1",
        cream: "#EFEBE2",
        stone: "#8A8378",
        stonelight: "#B8B2A4",
        line: "#DEDACE",
        brass: "#9C7A3C",
        brassdark: "#7C5F2C",
        forest: "#3F5D45",
        brick: "#8C4A3B",
      },
      fontFamily: {
        display: ["BodoniModa_400Regular"],
        "display-medium": ["BodoniModa_500Medium"],
        "display-semibold": ["BodoniModa_600SemiBold"],
        "display-italic": ["BodoniModa_400Regular_Italic"],
        sans: ["Jost_400Regular"],
        "sans-medium": ["Jost_500Medium"],
        "sans-semibold": ["Jost_600SemiBold"],
        "sans-light": ["Jost_300Light"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
    },
  },
  plugins: [],
};
