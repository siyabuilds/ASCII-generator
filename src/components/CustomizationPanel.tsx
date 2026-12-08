import { Type } from 'lucide-react'
import { FontSelector } from './FontSelector'
import type { AsciiFont } from '../types'

interface CustomizationPanelProps {
  font: AsciiFont
  onFontChange: (font: AsciiFont) => void
  fontSize: number
  onFontSizeChange: (fontSize: number) => void
  preserveWhitespace: boolean
  onPreserveWhitespaceChange: (preserve: boolean) => void
  wordWrap: boolean
  onWordWrapChange: (wrap: boolean) => void
}

export function CustomizationPanel({
  font,
  onFontChange,
  fontSize,
  onFontSizeChange,
  preserveWhitespace,
  onPreserveWhitespaceChange,
  wordWrap,
  onWordWrapChange,
}: CustomizationPanelProps) {
  return (
    <section className="customization" aria-label="Output customization">
      <div className="section-heading">
        <span className="section-label">Customize</span>
        <span className="section-hint">Make it yours</span>
      </div>
      <div className="control-row">
        <label className="control-label" htmlFor="font-size">
          <Type size={15} />
          Output size
        </label>
        <div className="range-control">
          <input
            id="font-size"
            type="range"
            min="8"
            max="20"
            value={fontSize}
            onChange={(event) => onFontSizeChange(Number(event.target.value))}
            aria-label="Output font size"
          />
          <span className="range-value">{fontSize}px</span>
        </div>
      </div>
      <label className="toggle-row">
        <span>
          <strong>Word wrap</strong>
          <small>Wrap wide artwork to fit</small>
        </span>
        <input
          type="checkbox"
          checked={wordWrap}
          onChange={(event) => onWordWrapChange(event.target.checked)}
        />
        <span className="switch" aria-hidden="true" />
      </label>
      <label className="toggle-row">
        <span>
          <strong>Preserve whitespace</strong>
          <small>Keep spaces and line breaks as typed</small>
        </span>
        <input
          type="checkbox"
          checked={preserveWhitespace}
          onChange={(event) => onPreserveWhitespaceChange(event.target.checked)}
        />
        <span className="switch" aria-hidden="true" />
      </label>
      <div className="font-control">
        <span className="control-label">FIGlet font</span>
        <FontSelector value={font} onChange={onFontChange} />
      </div>
    </section>
  )
}
