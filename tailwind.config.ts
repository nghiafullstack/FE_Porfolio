import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';
import typography from '@tailwindcss/typography';

const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '2rem' },
      screens: { xl: '1200px' },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
      },
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        surface: token('surface'),
        muted: token('muted'),
        border: token('border'),
        primary: { DEFAULT: token('primary'), foreground: token('primary-foreground') },
        destructive: { DEFAULT: token('destructive'), foreground: token('destructive-foreground') },
        success: token('success'),
        // Hai màu của phần mở đầu và chân trang, không đổi theo theme
        night: '#0b0c11',
        ice: '#cfe8fb',
      },
      borderRadius: { lg: '10px', md: '7px', sm: '4px' },
    },
  },
  plugins: [animate, typography],
};

export default config;
