/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Design tokens from FIGMA_DESIGN_SPEC.md
        purple: {
          DEFAULT: '#4E2FD2', // core/wyze purple — primary accent
          dark: '#3B22A8', // checkout hover
          tint: '#F3F0FE', // active variant chip background
        },
        ink: '#1F1F1F', // Gray-C/Obsidian — headings / primary text
        body: '#4B4B4B', // body copy
        muted: '#717171', // Gray-C/600 — secondary text
        label: '#484848', // eyebrow / step label text
        hair: '#E5E5E5', // divider borders between steps
        card: '#CCCCCC', // default card + stepper border
        link: '#0000EE', // "Learn More" native link blue
        savings: '#1E7E34', // green savings text
        panel: '#EDF4FF', // expanded step + review panel background
        teal: '#0AA288', // selected variant chip border
        'teal-tint': '#1DF0BB0A', // selected variant chip background
        'red': "#D8392B",
        'muted': "#575757",
        'shell': "#E6EBF0",
        'base': "#F0F4F7",
        'divider': "#CED6DE",
        'review-label': "#A8B2BD",
        'price-difference': "#6F7882",
        'dark-ink':"#0B0D10",
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1' }],
        sm: ['0.875rem', { lineHeight: '1' }],
        base: ['1rem', { lineHeight: '1' }],
        lg: ['1.125rem', { lineHeight: '1' }],
        xl: ['1.25rem', { lineHeight: '1' }],
        '2xl': ['1.5rem', { lineHeight: '1' }],
        '3xl': ['1.875rem', { lineHeight: '1' }],
        '4xl': ['2.25rem', { lineHeight: '1' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      fontFamily: {
        sans: [
          'Gilroy',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        'gilroy-medium': [
          'Gilroy-Medium',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        'gilroy-regular': [
          'Gilroy-Regular',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        'gilroy-bold': [
          'Gilroy-Bold',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      borderRadius: {
        card: '10px',
        btn: '7px',
        panel: '12px',
        chip: '2px',
      },
      boxShadow: {
        selected: '0 0 0 2px #4E2FD2',
        card: '0 1px 3px rgba(0,0,0,.08), 0 1px 8px rgba(0,0,0,.04)',
        chip: '0 0 0 0.5px #CCCCCC',
        'chip-active': '0 0 0 0.5px #0AA288',
        'chip-hover': '0 0 0 0.5px #0AA28880',
      },
      maxWidth: {
        shell: '1440px',
      },
    },
  },
  plugins: [],
}
