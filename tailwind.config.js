/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        ink: token('ink'),
        text: token('text'),
        muted: token('muted'),
        rule: token('rule'),
        'rule-strong': token('rule-strong'),
        accent: token('accent'),
      },
    },
  },
  plugins: [],
}
