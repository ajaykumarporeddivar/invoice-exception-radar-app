/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: '#4F46E5', // A deep indigo for primary branding
        accent: '#10B981', // A vibrant green for positive actions/success
        danger: '#EF4444', // A strong red for exceptions/errors
        background: '#F9FAFB', // Light gray background
        surface: '#FFFFFF', // White for cards and panels
        text: '#1F2937', // Dark gray for primary text
        subtle: '#6B7280', // Medium gray for secondary text
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}