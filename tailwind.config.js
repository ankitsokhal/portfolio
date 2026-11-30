/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        charcoal: '#121212',
        surface: '#16161A',
        electric: {
          DEFAULT: '#3B82F6',
          bright: '#60A5FA',
          deep: '#2563EB',
        },
        violet: {
          DEFAULT: '#8B5CF6',
          soft: '#A78BFA',
          deep: '#7C3AED',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow':
          'radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.16), rgba(139, 92, 246, 0.08) 40%, transparent 70%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        glow: '0 0 40px -10px rgba(59, 130, 246, 0.45)',
        'glow-violet': '0 0 40px -10px rgba(139, 92, 246, 0.4)',
      },
    },
  },
  plugins: [],
};
