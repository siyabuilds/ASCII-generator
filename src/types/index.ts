export type Theme = 'dark' | 'light'

export type AsciiFont = string

export interface GeneratorOptions {
  text: string
  font: AsciiFont
  preserveWhitespace: boolean
}
