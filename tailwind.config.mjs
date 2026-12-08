/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './data/**/*.{yaml,yml}',
  ],
  theme: {
    extend: {
      colors: {
        ust: {
          goldink: '#8F6B1C',  // HKUST gold for text: >= 4.5:1 on white
        },
      },
      fontFamily: {
        sans: ['"Google Sans Display"', 'Arial', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tight2: '-0.01em',
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};
