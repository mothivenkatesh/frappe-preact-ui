/**
 * Frappe Tailwind plugin — exposes the Frappe Design System tokens
 * (surface / outline / ink / colors) as CSS variables and Tailwind
 * semantic classes. Reads from ../tokens/frappe-colors.json.
 *
 * Consumers normally use the Tailwind preset in ./preset.cjs which wires
 * this plugin + the theme. Use this directly only if you need finer
 * control.
 */

const plugin = require('tailwindcss/plugin')
const fs = require('fs')
const path = require('path')

const colorsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'tokens', 'frappe-colors.json'), 'utf8')
)

function resolveColor(ref) {
  if (!ref) return null
  const [mode, color, shade] = ref.split('/')
  if (mode === 'lightMode') return colorsData.lightMode[color]?.[shade] ?? null
  if (mode === 'darkMode')  return colorsData.darkMode[color]?.[shade] ?? null
  if (mode === 'neutral')   return colorsData.neutral[color] ?? null
  if (mode === 'overlay')   return colorsData.overlay[color]?.[shade] ?? null
  return null
}

function generateCSSVariables() {
  const root = {}
  const dark = {}
  const tv = colorsData.themedVariables

  for (const category of Object.keys(tv.light)) {
    for (const name of Object.keys(tv.light[category])) {
      root[`--${category}-${name}`] = resolveColor(tv.light[category][name])
    }
  }
  for (const category of Object.keys(tv.dark)) {
    for (const name of Object.keys(tv.dark[category])) {
      dark[`--${category}-${name}`] = resolveColor(tv.dark[category][name])
    }
  }

  for (const [color, shades] of Object.entries(colorsData.lightMode)) {
    for (const [shade, val] of Object.entries(shades)) {
      root[`--${color}-${shade}`] = val
    }
  }
  for (const [color, shades] of Object.entries(colorsData.darkMode)) {
    for (const [shade, val] of Object.entries(shades)) {
      dark[`--dark-${color}-${shade}`] = val
    }
  }

  return { ':root': root, '[data-theme="dark"]': dark }
}

function generateSemanticColors() {
  const out = { outline: {}, surface: {}, ink: {} }
  const tv = colorsData.themedVariables
  for (const category of Object.keys(tv.light)) {
    for (const name of Object.keys(tv.light[category])) {
      const fallback = resolveColor(tv.light[category][name])
      out[category][name] = `var(--${category}-${name}, ${fallback})`
    }
  }
  return out
}

function generateColorPalette() {
  const pal = {
    inherit: 'inherit', current: 'currentColor', transparent: 'transparent',
    black: '#000000', white: '#FFFFFF',
  }
  for (const [color, shades] of Object.entries(colorsData.lightMode)) {
    pal[color] = { ...shades }
  }
  for (const [color, shades] of Object.entries(colorsData.darkMode)) {
    pal[`dark-${color}`] = { ...shades }
  }
  if (colorsData.overlay?.white)  pal['white-overlay']  = { ...colorsData.overlay.white }
  if (colorsData.overlay?.black)  pal['black-overlay']  = { ...colorsData.overlay.black }
  return pal
}

const cssVariables = generateCSSVariables()
const semanticColors = generateSemanticColors()

module.exports = {
  plugin: plugin(({ addBase }) => addBase(cssVariables)),
  semanticColors,
  colorPalette: generateColorPalette(),
  tokens: colorsData,
  resolveColor,
}
