/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
    darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
  badscript: ["BadScript"],
  jost: ["JostRegular"],
      "jost-medium": ["JostMedium"],
      "jost-semibold": ["JostSemiBold"],
      "jost-bold": ["JostBold"],
},
    },
  },
  plugins: [],
}