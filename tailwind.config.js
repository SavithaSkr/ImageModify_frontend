/**
 * Tailwind CSS configuration for the ImageModify front‑end.
 *
 * The colour palette below draws inspiration from modern SaaS
 * products like FAL.ai and Peedief by providing a range of primary
 * and secondary hues. You can further extend or customise these
 * colours to match your brand identity. Tailwind will scan all
 * files in the project and generate classes accordingly.
 */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#e6e9ff',
          200: '#c7d0fc',
          300: '#a5affa',
          400: '#818df8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#2f2a8a',
        },
        secondary: {
          50: '#f4fbff',
          100: '#e4f5fe',
          200: '#bee5fd',
          300: '#8cd2fa',
          400: '#63c1f8',
          500: '#31b3f7',
          600: '#0c9de0',
          700: '#097eb6',
          800: '#076790',
          900: '#055270',
        },
      },
    },
  },
  plugins: [],
};