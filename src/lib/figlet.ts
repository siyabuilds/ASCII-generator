import figlet from 'figlet'
import type { AsciiFont } from '../types'

const fontLoads = new Map<AsciiFont, Promise<void>>()

function loadFont(fontName: AsciiFont): Promise<void> {
  const existing = fontLoads.get(fontName)
  if (existing) return existing

  const load = fetch(
    `${import.meta.env.BASE_URL}figlet-fonts/${encodeURIComponent(fontName)}.flf`,
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Unable to load FIGlet font "${fontName}" (${response.status}).`)
      }
      return response.text()
    })
    .then((data) => {
      figlet.parseFont(fontName, data)
    })
    .catch((cause: unknown) => {
      fontLoads.delete(fontName)
      throw cause
    })

  fontLoads.set(fontName, load)
  return load
}

export async function generateAscii(
  text: string,
  font: AsciiFont,
  preserveWhitespace: boolean,
): Promise<string> {
  if (!text.trim()) return ''

  const formattedText = preserveWhitespace
    ? text
    : text.trim().replace(/\s+/g, ' ')

  await loadFont(font)
  return figlet.text(formattedText, {
    font,
    horizontalLayout: 'fitted',
    verticalLayout: 'default',
  })
}
