import { ChevronDown } from 'lucide-react'
import { fonts } from '../lib/fonts'
import type { AsciiFont } from '../types'

interface FontSelectorProps {
  value: AsciiFont
  onChange: (font: AsciiFont) => void
}

export function FontSelector({ value, onChange }: FontSelectorProps) {
  return (
    <label className="select-wrap">
      <span className="sr-only">FIGlet font</span>
      <select
        aria-label="FIGlet font"
        value={value}
        onChange={(event) => onChange(event.target.value as AsciiFont)}
      >
        {fonts.map((font) => (
          <option value={font} key={font}>{font}</option>
        ))}
      </select>
      <ChevronDown size={15} aria-hidden="true" />
    </label>
  )
}
