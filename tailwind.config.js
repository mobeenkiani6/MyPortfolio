/** @type {import('tailwindcss').Config} */
const tok = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: tok('bg'),
        surface: tok('surface'),
        raised: tok('raised'),
        fg: tok('fg'),
        'fg-2': tok('fg-2'),
        muted: tok('muted'),
        amber: tok('amber'),
        sky: tok('sky'),
        mint: tok('mint'),
        line: 'rgb(255 255 255 / 0.08)',
      },
      fontFamily: {
        display: ['"Cabinet Grotesk"', 'ui-sans-serif', 'sans-serif'],
        sans: ['"General Sans"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '1400px',
        prose: '62ch',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
};
