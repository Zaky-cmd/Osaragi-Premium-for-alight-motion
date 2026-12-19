/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#080910',
        bg2: '#10121C',
        card: '#151827',
        primary: '#8B5CF6',
        secondary: '#A78BFA',
        accent: '#C4B5FD',
        muted: '#9298A8',
        success: '#22C55E',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(139, 92, 246, 0.25)',
        glowSm: '0 0 20px rgba(139, 92, 246, 0.18)',
      },
      backgroundImage: {
        'purple-radial': 'radial-gradient(ellipse at top, rgba(139,92,246,0.18), transparent 60%)',
        'purple-radial-2': 'radial-gradient(ellipse at bottom right, rgba(167,139,250,0.12), transparent 55%)',
      },
    },
  },
  plugins: [],
}
