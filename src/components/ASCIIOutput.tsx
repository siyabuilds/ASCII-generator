import { Check, Clipboard, Download, Terminal } from 'lucide-react'

interface ASCIIOutputProps {
  output: string
  error: string
  fontSize: number
  wordWrap: boolean
  copied: boolean
  onCopy: () => void
  onDownload: () => void
}

export function ASCIIOutput({
  output,
  error,
  fontSize,
  wordWrap,
  copied,
  onCopy,
  onDownload,
}: ASCIIOutputProps) {
  return (
    <section className="panel output-panel" aria-label="ASCII art output">
      <div className="panel-heading output-heading">
        <div className="panel-title-group">
          <span className="panel-icon output-icon"><Terminal size={16} /></span>
          <div>
            <h2>Preview</h2>
            <p>Your art, ready to share</p>
          </div>
        </div>
        <div className="output-actions">
          <button
            className={`button button-secondary ${copied ? 'is-copied' : ''}`}
            type="button"
            onClick={onCopy}
            disabled={!output}
          >
            {copied ? <Check size={15} /> : <Clipboard size={15} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            className="button button-primary"
            type="button"
            onClick={onDownload}
            disabled={!output}
          >
            <Download size={15} />
            <span>Download</span>
          </button>
        </div>
      </div>
      <div className={`output-canvas ${output ? 'has-output' : ''}`}>
        {error ? (
          <div className="empty-state error-state" role="alert">
            <div className="empty-icon"><Terminal size={20} /></div>
            <strong>Couldn’t generate this text</strong>
            <span>{error}</span>
          </div>
        ) : output ? (
          <pre
            className={`ascii-art ${wordWrap ? 'wrap' : ''}`}
            style={{ fontSize: `${fontSize}px` }}
            aria-label="Generated ASCII art"
          >
            {output}
          </pre>
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><span>_</span><span>&gt;</span></div>
            <strong>Your canvas is waiting</strong>
            <span>Enter some text to see the magic happen.</span>
          </div>
        )}
      </div>
      <div className="output-footer">
        <span><span className="status-dot" /> Ready to create</span>
        <span>{output.length.toLocaleString()} characters</span>
      </div>
    </section>
  )
}
