import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#00243F',
        midnight: '#00152B',
        turquoise: { DEFAULT: '#00C7DC', dark: '#009FB0' },
        mist: '#F4F7FA',
        line: '#DFE6EE',
        ink: '#0D1B2A',
        mute: '#56677A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
      keyframes: {
        flow: { to: { strokeDashoffset: '-32' } },
        rise: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: { flow: 'flow 1.1s linear infinite', rise: 'rise .7s ease both' },
    },
  },
  plugins: [],
} satisfies Config;
