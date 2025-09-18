/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // brand colors from your logo
        brand: {
          primary: "#1FA277",
          secondary: "#23384B",
          accent: "#1E8D8D",
        },
        surface: {
          DEFAULT: "#0B1016",
          2: "#101823",
          3: "#0F2535"
        },
        text: { DEFAULT: "#E6EDF3", soft: "#A6B5C6" }
      },
      borderRadius: { xl: "1rem", "2xl": "1.25rem", "3xl": "1.5rem" },
      boxShadow: {
        soft: "0 14px 60px rgba(0,0,0,.30)",
        glow: "0 0 0 1px rgba(31,162,119,.28), 0 20px 80px rgba(31,162,119,.16)"
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-6px)" } },
        shimmer: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "100% 50%" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite"
      }
    },
  },
  plugins: [],
};
