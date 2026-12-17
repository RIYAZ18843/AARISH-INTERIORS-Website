/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D4AF37', // Rich Metallic Gold
        darkGreen: '#0F0F0F', // Ultra-Premium Studio Black (keeps 'darkGreen' variable name for stability)
        lightBeige: '#FAFAFA', // Ultra-clean off-white
        heading: '#0F172A', // Slate 900
        text: '#475569' // Slate 600
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      },
    },
  },
  plugins: [],
}
