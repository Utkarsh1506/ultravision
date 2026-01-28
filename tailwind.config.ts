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
        'solar-yellow': '#fcd34d',
        'solar-yellow-light': '#fef3c7',
        'clean-green': '#10b981',
        'clean-green-light': '#d1fae5',
        'accent-blue': '#3b82f6',
        'accent-blue-light': '#dbeafe',
        'text-dark': '#1f2937',
        'text-light': '#6b7280',
        'border-light': '#e5e7eb',
      },
    },
  },
  plugins: [],
};

export default config;
