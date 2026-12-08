export type Theme = 'dark' | 'light'

export type AsciiFont =
  | 'Standard'
  | 'Slant'
  | 'Big'
  | 'Small'
  | 'Block'
  | 'Bubble'
  | 'Digital'
  | '3-D'

export interface GeneratorOptions {
  text: string
  font: AsciiFont
  preserveWhitespace: boolean
}
