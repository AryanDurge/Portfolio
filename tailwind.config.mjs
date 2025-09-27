// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     // "./app/page/**/*.{js,ts,jsx,tsx,mdx}",
//     // "./app/components/**/*.{js,ts,jsx,tsx,mdx}",
//     // "./app/**/*.{js,ts,jsx,tsx,mdx}",
//     "./pages/**/*.{js,ts,jsx,tsx,mdx}",
//     "./components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./app/**/*.{js,ts,jsx,tsx,mdx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         lightHover: '#fcf4ff',
//         darkHower: '#2a004a',
//         darkTheme: '#11001F',
//       },
//       fontFamily: {
//         Outfit: ["Outfit", "sans-serif"],
//         Ovo: ["Ovo", "serif"],
//       }
//     },
//   },
//   plugins: [],
// };

// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./app/**/*.{js,ts,jsx,tsx,mdx}",
//     "./app/components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./globals.css",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         lightHover: "#fcf4ff",
//         darkHover: "#2a004a",
//         darkTheme: "#11001F",
//       },
//       fontFamily: {
//         Outfit: ["Outfit", "sans-serif"],
//         Ovo: ["Ovo", "serif"],
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",       // covers app and app/components
    "./app/components/**/*.{js,ts,jsx,tsx}", // explicitly covers your components
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",     // if you use pages dir
  ],
  safelist: [
    "hover:bg-lightHover",
    "hover:bg-darkHover",
    "bg-darkTheme",
  ],
  theme: {
    extend: {
      colors: {
        lightHover: "#fcf4ff",
        darkHover: "#2a004a",
        darkTheme: "#11001F",
      },
      fontFamily: {
        Outfit: ["Outfit", "sans-serif"],
        Ovo: ["Ovo", "serif"],
      },
    },
  },
  plugins: [],
};
