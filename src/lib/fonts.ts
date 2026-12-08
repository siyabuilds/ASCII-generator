import type { AsciiFont } from '../types'
import fontNames from './font-names.json'

export type FontCategory =
  | 'Classic'
  | '3D & Dimensional'
  | 'Technical & Futuristic'
  | 'Decorative'
  | 'Artistic'

const categories: FontCategory[] = [
  'Classic',
  '3D & Dimensional',
  'Technical & Futuristic',
  'Decorative',
  'Artistic',
]

const classicFonts = new Set([
  'standard', 'big', 'small', 'banner', 'block', 'doom', 'slant', 'mini',
  'roman', 'script', 'bubble', 'lean', 'thick', 'thin', 'rounded', 'chunky',
  'colossal', 'ogre', 'varsity',
])

const technicalFonts = new Set([
  'digital', 'computer', 'cyberlarge', 'cybermedium', 'cybersmall', 'speed',
  'letters', 'brite', 'briteb', 'britebi', 'britei',
])

function getCategory(name: string): FontCategory {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '')

  if (/(3d|isometric|shadow|relief)/.test(normalized)) return '3D & Dimensional'
  if (technicalFonts.has(normalized)) return 'Technical & Futuristic'
  if (classicFonts.has(normalized)) return 'Classic'
  if (/(cyber|digital|computer|speed|tech|electronic|terminal)/.test(normalized)) {
    return 'Technical & Futuristic'
  }
  if (/(starwars|graffiti|poison|bloody|varsity|graff)/.test(normalized)) {
    return 'Decorative'
  }
  return 'Artistic'
}

export const fonts: AsciiFont[] = [...fontNames].sort((a, b) => a.localeCompare(b))

export const categorizedFonts = Object.fromEntries(
  categories.map((category) => [category, fonts.filter((font) => getCategory(font) === category)]),
) as Record<FontCategory, AsciiFont[]>
