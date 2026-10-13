import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2E9E73',
          pressed: '#237A59',
          soft: '#E1F5EC',
          dark: '#1E6B4E',
        },
        ink: {
          DEFAULT: '#0D2233',
          pressed: '#081926',
          soft: '#5A7183',
          muted: '#8DA0AD',
        },
        paper: {
          DEFAULT: '#F8FAFC',
          road: '#F1F4F6',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          sunken: '#E7EDF1',
        },
        dc: {
          DEFAULT: '#E4570D',
          soft: '#FDEDE3',
        },
        ac: {
          DEFAULT: '#0E7490',
          soft: '#E3F1F5',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-manrope)',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        resting: '0 2px 8px rgba(13, 34, 51, 0.04)',
        floating: '0 4px 20px rgba(13, 34, 51, 0.08)',
        lifted: '0 12px 36px rgba(13, 34, 51, 0.12)',
        glow: '0 0 35px rgba(46, 158, 115, 0.25)',
      },
      borderRadius: {
        sm: '10px',
        md: '14px',
        lg: '20px',
        xl: '28px',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
