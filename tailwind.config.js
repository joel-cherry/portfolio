/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F3EDE2',
        paper: '#FBF8F1',
        ink: '#111111',
        retro: {
          red: '#D94F45',
          sky: '#8FD3E8',
          mustard: '#F2D77E',
          salmon: '#F4A9A0',
        },
      },
      fontFamily: {
        display: ['Bungee', 'Impact', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      borderWidth: { 3: '3px' },
      boxShadow: {
        brutal: '5px 5px 0 #111',
        'brutal-sm': '3px 3px 0 #111',
        'brutal-lg': '8px 8px 0 #111',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pop: {
          '0%': { opacity: 0, transform: 'translateY(10px) scale(0.85) rotate(-4deg)' },
          '70%': { opacity: 1, transform: 'translateY(-2px) scale(1.04) rotate(1deg)' },
          '100%': { opacity: 1, transform: 'none' },
        },
        spinslow: { to: { transform: 'rotate(360deg)' } },
        wiggle: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        pop: 'pop 0.4s cubic-bezier(.2,.9,.3,1.3) both',
        spinslow: 'spinslow 14s linear infinite',
        wiggle: 'wiggle 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
