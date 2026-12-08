import { ChevronDown, Shuffle } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { categorizedFonts, fonts } from '../lib/fonts'
import type { AsciiFont } from '../types'

interface FontSelectorProps {
  value: AsciiFont
  onChange: (font: AsciiFont) => void
}

export function FontSelector({ value, onChange }: FontSelectorProps) {
  const searchId = useId()
  const [query, setQuery] = useState('')
  const filteredFonts = useMemo(() => {
    const search = query.trim().toLowerCase()
    return search ? fonts.filter((font) => font.toLowerCase().includes(search)) : fonts
  }, [query])
  const visibleFontSet = new Set(filteredFonts)

  const chooseRandomFont = () => {
    if (!filteredFonts.length) return
    onChange(filteredFonts[Math.floor(Math.random() * filteredFonts.length)])
  }

  return (
    <div className="font-picker">
      <div className="font-picker-controls">
        <label className="sr-only" htmlFor={searchId}>Search FIGlet fonts</label>
        <input
          id={searchId}
          type="search"
          placeholder="Search fonts"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button
          className="font-random-button"
          type="button"
          aria-label="Choose a random FIGlet font"
          title="Choose a random font"
          disabled={!filteredFonts.length}
          onClick={chooseRandomFont}
        >
          <Shuffle size={14} aria-hidden="true" />
        </button>
      </div>
      <label className="select-wrap">
        <span className="sr-only">FIGlet font</span>
        <select
          aria-label="FIGlet font"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {!visibleFontSet.has(value) && (
            <optgroup label="Current selection">
              <option value={value}>{value}</option>
            </optgroup>
          )}
          {Object.entries(categorizedFonts).map(([category, categoryFonts]) => {
            const matches = categoryFonts.filter((font) => visibleFontSet.has(font))
            if (!matches.length) return null
            return (
              <optgroup label={category} key={category}>
                {matches.map((font) => <option value={font} key={font}>{font}</option>)}
              </optgroup>
            )
          })}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </label>
      <span className="font-count" aria-live="polite">
        {fonts.length} fonts{query.trim() ? ` · ${filteredFonts.length} shown` : ' available'}
      </span>
      {query.trim() && filteredFonts.length === 0 && (
        <span className="font-no-results">No fonts match “{query}”.</span>
      )}
    </div>
  )
}
