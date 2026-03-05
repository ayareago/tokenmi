/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './ui.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark surfaces (zinc-based)
        surface: {
          bg:       '#111113',   // main background
          card:     '#1c1c1f',   // cards / panels
          elevated: '#242428',   // hovered / elevated cards
          border:   '#2e2e33',   // default borders
          subtle:   '#222226',   // subtle separators
        },
        // Violet brand
        brand: {
          50:   '#f5f3ff',
          100:  '#ede9fe',
          200:  '#ddd6fe',
          400:  '#a78bfa',
          500:  '#8b5cf6',
          600:  '#7c3aed',
          700:  '#6d28d9',
          950:  '#2e1065',
        },
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '14px' }],
      },
    },
  },
  plugins: [],
};
