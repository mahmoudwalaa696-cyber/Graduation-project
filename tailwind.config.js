/** @type {import('tailwindcss').Config} */
export default {
     darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
     screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      xxl: '1536px',
    },
    extend: {
    colors: {
      bg: {
        light: "#f8fafc",
        dark: "#0f172a",
      },
      surface: {
        light: "#ffffff",
        dark: "#1e293b",
      },
      text: {
        light: "#0f172a",
        dark: "#f1f5f9",
      },
      primary: "#4db5ff",
    },
     fontFamily: {
        lobster: ['Lobster', 'cursive'],
          poppins: ['Poppins', 'sans-serif'],
      },
  },
  },
  plugins: [],
}