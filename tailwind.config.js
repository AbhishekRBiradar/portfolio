/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0D0D0D',
        panel: '#101010',
        card: '#161616',
        'card-elevated': '#1A1A1A',
        terminal: '#0A0A0A',
        'true-black': '#000000',
        volt: '#FFFE00',
        border: {
          DEFAULT: '#242424',
          hover: '#2E2E2E',
        },
        ink: {
          primary: '#F2F2ED',
          secondary: '#A0A09A',
          muted: '#707070',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.035em',
        technical: '0.18em',
      },
    },
  },
  plugins: [],
};
