/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Apple Garamond ITC closest web equivalent: Cormorant Garamond
        serif:   ['"Cormorant Garamond"', 'Garamond', 'Georgia', 'serif'],
        sans:    ['"Cormorant Garamond"', 'Garamond', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Garamond', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          primary:  '#C3A979',   // warm khaki gold — luxury, warmth
          deep:     '#8B6914',   // deep gold — calls to action
          muted:    '#A89060',   // mid gold
          light:    '#E8DECA',   // pale gold — highlights
          danger:   '#B03A2E',   // deep red — errors
          success:  '#2E7D52',   // forest green — confirmations
        },
        cream: {
          base:     '#FAFAF8',   // near-white warm base
          surface:  '#F5F0E8',   // warm cream — card backgrounds
          elevated: '#EDE6D6',   // deeper cream — elevated panels
          border:   '#DDD3C0',   // warm dividers
          deep:     '#D4C5AC',   // deeper warm border
        },
        ink: {
          primary:   '#1A1209',  // very dark warm black
          secondary: '#4A3F30',  // dark brown — body text
          muted:     '#8B7355',  // medium brown — metadata
          light:     '#B8A48A',  // light tan — placeholders
        },
      },
      minHeight: { target: '44px' },
      minWidth:  { target: '44px' },
      boxShadow: {
        'card':       '0 1px 8px rgba(163,130,80,0.07), 0 4px 20px rgba(0,0,0,0.05)',
        'card-hover': '0 4px 24px rgba(163,130,80,0.15), 0 12px 40px rgba(0,0,0,0.08)',
        'modal':      '0 24px 80px rgba(0,0,0,0.14), 0 4px 24px rgba(0,0,0,0.08)',
        'glow-gold':  '0 0 24px rgba(195,169,121,0.35)',
        'inner-top':  'inset 0 1px 0 rgba(255,255,255,0.8)',
      },
      animation: {
        'fade-in':     'fadeIn 0.4s ease-out forwards',
        'slide-up':    'slideUp 0.45s cubic-bezier(0.16,1,0.3,1)',
        'slide-right': 'slideRight 0.35s cubic-bezier(0.16,1,0.3,1)',
        'float':       'float 6s ease-in-out infinite',
        'shimmer':     'shimmer 2s linear infinite',
        'pulse-glow':  'pulseGlow 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-24px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition:  '500px 0' },
        },
        pulseGlow: {
          '0%,100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%':     { opacity: '1',   transform: 'scale(1.08)' },
        },
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      letterSpacing: {
        widest: '0.2em',
        wider:  '0.1em',
      },
    },
  },
  plugins: [],
};
