/**
 * Agency Mastery Tailwind theme.
 * Mirrors tokens.json. If you change a token, change it in tokens.json first, then propagate here.
 *
 * Usage:
 *   - Drop this into a Tailwind project as your tailwind.config.js
 *   - Or copy the `theme.extend` block into an existing config
 */

module.exports = {
  content: ['./**/*.{html,js,jsx,ts,tsx,vue,astro,njk}'],
  theme: {
    screens: {
      sm: '375px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        sm: '375px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        ink: {
          50:  '#FAFAF7',
          100: '#F1F2F0',
          200: '#E5E7EB',
          300: '#CBD0D5',
          400: '#9CA3AC',
          500: '#6B7280',
          600: '#4B5462',
          700: '#303843',
          800: '#1F252E',
          900: '#151A21',
          950: '#0E1116',
        },
        teal: {
          50:  '#E6FAFB',
          100: '#C8F2F4',
          200: '#9CE6EA',
          300: '#6FD9DF',
          400: '#3FCAD2',
          500: '#0FB8C1',
          600: '#0C969D',
          700: '#097278',
          800: '#064E52',
          900: '#032A2D',
          DEFAULT: '#0FB8C1',
        },
        orange: {
          50:  '#FFF1E5',
          100: '#FFD8B0',
          200: '#FFB67A',
          300: '#FF9244',
          400: '#FF7A1A',
          500: '#E2610A',
          600: '#B0490A',
          700: '#803105',
          DEFAULT: '#FF7A1A',
        },
        tension:    { 500: '#EF4444', DEFAULT: '#EF4444' },
        resolution: { 500: '#10B981', DEFAULT: '#10B981' },
        bone:       '#FAFAF7',
        fog:        '#E5E7EB',
        ops:        '#6B7280',
        slate:      '#151A21',
        summit:     '#0E1116',
      },
      fontFamily: {
        display: ['Raleway', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body:    ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        xs:   ['0.75rem',  { lineHeight: '1.4' }],
        sm:   ['0.875rem', { lineHeight: '1.6' }],
        base: ['1rem',     { lineHeight: '1.6' }],
        lg:   ['1.125rem', { lineHeight: '1.6' }],
        xl:   ['1.25rem',  { lineHeight: '1.5' }],
        '2xl':['1.5rem',   { lineHeight: '1.4' }],
        '3xl':['1.875rem', { lineHeight: '1.3' }],
        '4xl':['2.25rem',  { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        '5xl':['3rem',     { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '6xl':['3.75rem',  { lineHeight: '1.05',letterSpacing: '-0.02em' }],
        '7xl':['4.5rem',   { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        '8xl':['6rem',     { lineHeight: '1.0', letterSpacing: '-0.02em' }],
      },
      fontWeight: {
        regular:  '400',
        medium:   '500',
        semibold: '600',
        bold:     '700',
      },
      letterSpacing: {
        tight:   '-0.02em',
        normal:  '0',
        wide:    '0.05em',
        widest:  '0.15em',
      },
      lineHeight: {
        tight:   '1.05',
        snug:    '1.2',
        normal:  '1.4',
        relaxed: '1.6',
        loose:   '1.75',
      },
      spacing: {
        section: '7.5rem',
        'section-sm': '5rem',
        'section-lg': '10rem',
      },
      maxWidth: {
        container: '1280px',
        readable:  '720px',
        narrow:    '560px',
        measure:   '68ch',
      },
      borderRadius: {
        none: '0',
        sm:   '4px',
        md:   '8px',
        lg:   '12px',
        xl:   '16px',
        '2xl':'24px',
        pill: '9999px',
      },
      boxShadow: {
        e0: 'none',
        e1: '0 1px 2px rgba(15, 184, 193, 0.04), 0 1px 1px rgba(14, 17, 22, 0.06)',
        e2: '0 4px 8px rgba(15, 184, 193, 0.05), 0 2px 4px rgba(14, 17, 22, 0.08)',
        e3: '0 12px 24px rgba(15, 184, 193, 0.08), 0 4px 8px rgba(14, 17, 22, 0.12)',
        e4: '0 24px 48px rgba(15, 184, 193, 0.10), 0 8px 16px rgba(14, 17, 22, 0.16)',
        ring: '0 0 0 3px rgba(15, 184, 193, 0.35)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
      },
      transitionTimingFunction: {
        out:    'cubic-bezier(0.16, 1, 0.3, 1)',
        in:     'cubic-bezier(0.7, 0, 0.84, 0)',
        'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
}
