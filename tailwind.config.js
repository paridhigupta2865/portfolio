/** @type {import('tailwindcss').Config} */
// Tailwind CSS configuration with class-based Dark/Light mode support
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 16px rgba(0, 245, 255, 0.35)',
        'neon-purple': '0 0 16px rgba(168, 85, 247, 0.35)',
        'classic-win': '0 14px 36px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
