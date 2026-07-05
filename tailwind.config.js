module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        axon: {
          bg: '#0A0A0F',
          surface: '#1A1A2E',
          navy: '#12122A',
          parchment: '#E8E0D0',
          muted: '#8A8A9A',
          gold: '#C9A84C',
          'gold-hover': '#E2C06A',
        }
      },
      fontFamily: {
        grotesk: ['Space Grotesk', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-100%)' } },
        'draw-line': { '0%': { strokeDashoffset: '600' }, '100%': { strokeDashoffset: '0' } },
        'float-up': { '0%': { transform: 'translateY(100vh)', opacity: '0' }, '10%': { opacity: '1' }, '90%': { opacity: '1' }, '100%': { transform: 'translateY(-100px)', opacity: '0' } },
        'fade-in-up': { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'draw-line': 'draw-line 1.2s ease-out forwards',
        'float-up': 'float-up var(--duration) var(--delay) linear infinite',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
      }
    }
  },
  plugins: []
}