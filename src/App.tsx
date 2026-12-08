import { useEffect, useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { ASCIIOutput } from './components/ASCIIOutput'
import { CustomizationPanel } from './components/CustomizationPanel'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { FontSelector } from './components/FontSelector'
import { TextInput } from './components/TextInput'
import { useAsciiGenerator } from './hooks/useAsciiGenerator'
import { downloadTextFile } from './lib/download'
import { fonts } from './lib/fonts'
import type { AsciiFont, Theme } from './types'

function readPreference<T extends string>(
  key: string,
  fallback: T,
  allowed: readonly T[],
): T {
  try {
    const stored = localStorage.getItem(key)
    return stored && allowed.includes(stored as T) ? (stored as T) : fallback
  } catch (cause) {
    console.error(`Unable to read ${key} from localStorage.`, cause)
    return fallback
  }
}

function persistPreference(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch (cause) {
    console.error(`Unable to save ${key} to localStorage.`, cause)
  }
}

function App() {
  const [text, setText] = useState('')
  const [theme, setTheme] = useState<Theme>(() =>
    readPreference('ascii-studio-theme', 'dark', ['dark', 'light']),
  )
  const [font, setFont] = useState<AsciiFont>(() =>
    readPreference('ascii-studio-font', 'Standard', fonts),
  )
  const [fontSize, setFontSize] = useState(12)
  const [wordWrap, setWordWrap] = useState(true)
  const [preserveWhitespace, setPreserveWhitespace] = useState(false)
  const [copied, setCopied] = useState(false)
  const [notice, setNotice] = useState('')
  const { output, error } = useAsciiGenerator({ text, font, preserveWhitespace })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    persistPreference('ascii-studio-theme', theme)
  }, [theme])

  useEffect(() => {
    persistPreference('ascii-studio-font', font)
  }, [font])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2600)
    return () => window.clearTimeout(timer)
  }, [notice])

  const clearText = () => {
    setText('')
    setNotice('')
    setCopied(false)
  }

  const copyOutput = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(output)
      } else {
        const temporaryInput = document.createElement('textarea')
        temporaryInput.value = output
        temporaryInput.style.position = 'fixed'
        temporaryInput.style.opacity = '0'
        document.body.append(temporaryInput)
        temporaryInput.select()
        const copiedSuccessfully = document.execCommand('copy')
        temporaryInput.remove()
        if (!copiedSuccessfully) throw new Error('Clipboard access was denied.')
      }
      setCopied(true)
      setNotice('ASCII art copied to clipboard')
      window.setTimeout(() => setCopied(false), 2200)
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Clipboard access failed.'
      setNotice(message)
    }
  }

  const downloadOutput = () => {
    try {
      downloadTextFile(output)
      setNotice('Your .txt file is ready')
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Unable to download the file.')
    }
  }

  return (
    <div className="app-shell mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 sm:px-7 lg:px-14">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
      />
      <main>
        <section className="intro">
          <div className="eyebrow"><Sparkles size={13} /> THE TEXT-TO-ART WORKSPACE</div>
          <h1>Make your words<br /><span>impossible to ignore.</span></h1>
          <p>Turn ordinary text into extraordinary ASCII art.</p>
          <div className="intro-underline" aria-hidden="true"><span /></div>
        </section>

        <div className="workspace">
          <section className="panel input-panel" aria-label="ASCII art input">
            <div className="panel-heading">
              <div className="panel-title-group">
                <span className="panel-icon input-icon"><span>✳</span></span>
                <div>
                  <h2>Input</h2>
                  <p>What would you like to create?</p>
                </div>
              </div>
              <span className="live-tag"><span /> LIVE</span>
            </div>
            <TextInput value={text} onChange={setText} onClear={clearText} />
            <CustomizationPanel
              font={font}
              onFontChange={setFont}
              fontSize={fontSize}
              onFontSizeChange={setFontSize}
              preserveWhitespace={preserveWhitespace}
              onPreserveWhitespaceChange={setPreserveWhitespace}
              wordWrap={wordWrap}
              onWordWrapChange={setWordWrap}
            />
            <div className="mobile-font">
              <span>Font style</span>
              <FontSelector value={font} onChange={setFont} />
            </div>
            <div className="input-tip">
              <span className="tip-key">TIP</span>
              <span>Shorter text often makes the boldest impression.</span>
            </div>
          </section>

          <ASCIIOutput
            output={output}
            error={error}
            fontSize={fontSize}
            wordWrap={wordWrap}
            copied={copied}
            onCopy={copyOutput}
            onDownload={downloadOutput}
          />
        </div>
        <div className="workspace-caption">
          <span>Built for makers, devs, and text enthusiasts.</span>
          <span><Check size={13} /> Nothing is stored or sent anywhere</span>
        </div>
      </main>
      <Footer />
      {notice && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} />
          {notice}
        </div>
      )}
    </div>
  )
}

export default App
