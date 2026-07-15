/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        // Font default website
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        // Font tambahan untuk elemen dekoratif/judul
        cinzel: ['Cinzel', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
        dark: '#0f172a',      // Navy sangat gelap untuk text/background gelap
        navy: '#1e293b',      // Biru keabuan elegan
        ice: '#e0f2fe',       // Biru es muda untuk aksen
      },
        primary: "#2563EB",
        white: "#FFFFFF",
        light: "#F8FAFC",
        secondary: "#DBEAFE",
        success: "#22C55E",
        danger: "#EF4444",
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}