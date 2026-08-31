/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#06080D',
        panel: '#0D1119',
        panel2: '#121826',
        line: '#1C2333',
        signal: '#4C8DFF',
        plasma: '#FF3D9A',
        mint: '#35F2C0',
        ink: '#E7EAF2',
        muted: '#7C86A1',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(76,141,255,0.35), 0 0 60px rgba(76,141,255,0.08)',
        'glow-magenta': '0 0 20px rgba(255,61,154,0.35), 0 0 60px rgba(255,61,154,0.08)',
        'glow-mint': '0 0 16px rgba(53,242,192,0.4)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        flowline: {
          '0%': { strokeDashoffset: 240 },
          '100%': { strokeDashoffset: 0 },
        },
        pulse2: {
          '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.15)' },
        },
        rise: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(12px,-10px)' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        flowline: 'flowline 3s linear infinite',
        pulse2: 'pulse2 2.4s ease-in-out infinite',
        rise: 'rise 0.7s cubic-bezier(0.16,1,0.3,1) both',
        drift: 'drift 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
