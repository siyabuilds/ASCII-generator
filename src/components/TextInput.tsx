import { Eraser } from 'lucide-react'

interface TextInputProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
}

export function TextInput({ value, onChange, onClear }: TextInputProps) {
  return (
    <div className="input-frame">
      <textarea
        aria-label="Text to convert"
        placeholder="Type something awesome..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={300}
        spellCheck={false}
      />
      <div className="input-meta">
        <span>{value.length} / 300</span>
        <button
          className="text-button"
          type="button"
          onClick={onClear}
          disabled={!value}
        >
          <Eraser size={14} />
          Clear
        </button>
      </div>
    </div>
  )
}
