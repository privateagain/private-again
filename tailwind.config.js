/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sage: '#2D5A3D',
        'sage-light': '#E8F0EB',
        'sage-border': '#B8D4C0',
        'sage-text': '#1A3D27',
        danger: '#8B2F2F',
        'danger-light': '#F5EDED',
        'danger-border': '#C9A0A0',
        warn: '#6B4A1A',
        'warn-light': '#FBF5EB',
        'warn-border': '#D4B896',
        cream: '#F7F5F0',
        surface: '#FFFFFF',
        surface2: '#F0EDE6',
        border: '#DDD9D0',
        border2: '#C8C3B8',
        stone: '#1A1916',
        muted: '#6B6760',
        muted2: '#9B978F',
      },
      fontFamily: {
        sans: ["'DM Sans'", 'system-ui', 'sans-serif'],
        mono: ["'DM Mono'", 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
