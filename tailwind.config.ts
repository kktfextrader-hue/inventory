import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
    './shared/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Custom brand colors
        brand: {
          green: {
            50:  '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0',
            300: '#86efac', 400: '#4ade80', 500: '#22c55e',
            600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d',
          },
          gold: {
            50:  '#fffbeb', 100: '#fef3c7', 200: '#fde68a',
            300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b',
            600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f',
          },
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up':   { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'scan-line':  { '0%,100%': { top: '5%' }, '50%': { top: '95%' } },
        'fade-in':    { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-up':   { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'pulse-ring': { '0%': { transform: 'scale(0.85)', opacity: '1' }, '100%': { transform: 'scale(2)', opacity: '0' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up':   'accordion-up 0.2s ease-out',
        'scan-line':  'scan-line 2s ease-in-out infinite',
        'fade-in':    'fade-in 0.25s ease-out',
        'slide-up':   'slide-up 0.3s ease-out',
        'pulse-ring': 'pulse-ring 1.5s ease-out infinite',
      },
      boxShadow: {
        card:       '0 2px 12px rgba(0,0,0,0.06)',
        'card-md':  '0 4px 20px rgba(0,0,0,0.10)',
        'card-lg':  '0 8px 32px rgba(0,0,0,0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
