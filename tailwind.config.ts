import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#19325C',
          50: '#EEF1F7',
          100: '#D0D9EC',
          200: '#A1B3D9',
          300: '#728DC6',
          400: '#4367B3',
          500: '#19325C',
          600: '#142849',
          700: '#0F1E37',
          800: '#0A1424',
          900: '#050A12',
        },
        danger: '#ED3833',
        warning: '#BB9347',
        success: '#0E736E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 4px rgba(25, 50, 92, 0.08), 0 4px 16px rgba(25, 50, 92, 0.06)',
        'card-hover': '0 4px 12px rgba(25, 50, 92, 0.12), 0 8px 24px rgba(25, 50, 92, 0.08)',
      },
    },
  },
  plugins: [],
}
export default config
