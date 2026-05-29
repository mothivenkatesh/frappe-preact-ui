/**
 * frappe-preact-ui — Tailwind preset.
 *
 * Drop into any project's tailwind.config.cjs to inherit the Frappe
 * Design System palette, semantic surface / outline / ink classes,
 * border radii, shadows, and font size scale.
 *
 *   // tailwind.config.cjs
 *   const frappePreactUI = require('frappe-preact-ui/tailwind/preset.cjs')
 *   module.exports = {
 *     presets: [frappePreactUI],
 *     content: ['./index.html', './src/**\/*.{ts,tsx,jsx,js}'],
 *   }
 *
 * The `2xl` and `3xl` breakpoints are included by default so wide
 * monitors get respected without extra config.
 */

const { plugin, semanticColors, colorPalette } = require('./plugin.cjs')

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    colors: colorPalette,
    borderRadius: {
      none: '0px', sm: '0.25rem', DEFAULT: '0.5rem',
      md: '0.625rem', lg: '0.75rem', xl: '1rem',
      '2xl': '1.25rem', full: '9999px',
    },
    boxShadow: {
      sm: '0px 1px 2px rgba(0,0,0,0.1)',
      DEFAULT: '0px 0px 1px rgba(0,0,0,0.45), 0px 1px 2px rgba(0,0,0,0.1)',
      md: '0px 0px 1px rgba(0,0,0,0.12), 0px 0.5px 2px rgba(0,0,0,0.15), 0px 2px 3px rgba(0,0,0,0.16)',
      lg: '0px 0px 1px rgba(0,0,0,0.35), 0px 6px 8px -4px rgba(0,0,0,0.1)',
      xl: '0px 0px 1px rgba(0,0,0,0.19), 0px 1px 2px rgba(0,0,0,0.07), 0px 6px 15px -5px rgba(0,0,0,0.11)',
      '2xl': '0px 0px 1px rgba(0,0,0,0.2), 0px 1px 3px rgba(0,0,0,0.05), 0px 10px 24px -3px rgba(0,0,0,0.1)',
      none: 'none',
    },
    fontSize: {
      '2xs': ['11px', { lineHeight: '1.15', letterSpacing: '0.01em', fontWeight: '420' }],
      xs:    ['12px', { lineHeight: '1.15', letterSpacing: '0.02em', fontWeight: '420' }],
      sm:    ['13px', { lineHeight: '1.15', letterSpacing: '0.02em', fontWeight: '420' }],
      base:  ['14px', { lineHeight: '1.15', letterSpacing: '0.02em', fontWeight: '420' }],
      lg:    ['16px', { lineHeight: '1.15', letterSpacing: '0.02em', fontWeight: '400' }],
      xl:    ['18px', { lineHeight: '1.15', letterSpacing: '0.01em', fontWeight: '400' }],
      '2xl': ['20px', { lineHeight: '1.15', letterSpacing: '0.01em', fontWeight: '400' }],
      '3xl': ['24px', { lineHeight: '1.15', letterSpacing: '0.005em', fontWeight: '400' }],
    },
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px', '3xl': '1920px' },
    extend: {
      textColor:        { ink: semanticColors.ink },
      backgroundColor:  { surface: semanticColors.surface },
      borderColor: () => ({
        DEFAULT: 'var(--outline-gray-1)',
        outline: semanticColors.outline,
      }),
      fill:             { ink: semanticColors.ink, surface: semanticColors.surface },
      stroke:           { ink: semanticColors.ink },
      placeholderColor: { ink: semanticColors.ink },
      ringColor:        { outline: semanticColors.outline },
      spacing: {
        4.5: '1.125rem', 5.5: '1.375rem', 6.5: '1.625rem',
        7.5: '1.875rem', 8.5: '2.125rem', 9.5: '2.375rem',
      },
    },
  },
  plugins: [plugin],
}
