import figlet from 'figlet'
import standard from 'figlet/fonts/Standard'
import slant from 'figlet/fonts/Slant'
import big from 'figlet/fonts/Big'
import small from 'figlet/fonts/Small'
import block from 'figlet/fonts/Block'
import bubble from 'figlet/fonts/Bubble'
import digital from 'figlet/fonts/Digital'
import threeD from 'figlet/fonts/3-D'
import type { AsciiFont } from '../types'

const fontData: Record<AsciiFont, string> = {
  Standard: standard,
  Slant: slant,
  Big: big,
  Small: small,
  Block: block,
  Bubble: bubble,
  Digital: digital,
  '3-D': threeD,
}

for (const [fontName, data] of Object.entries(fontData)) {
  figlet.parseFont(fontName, data)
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

  return figlet.text(formattedText, {
    font,
    horizontalLayout: 'fitted',
    verticalLayout: 'default',
  })
}
