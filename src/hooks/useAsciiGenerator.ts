import { useEffect, useState } from 'react'
import { generateAscii } from '../lib/figlet'
import type { AsciiFont } from '../types'

interface UseAsciiGeneratorOptions {
  text: string
  font: AsciiFont
  preserveWhitespace: boolean
}

export function useAsciiGenerator({
  text,
  font,
  preserveWhitespace,
}: UseAsciiGeneratorOptions) {
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const timer = window.setTimeout(() => {
      if (!text.trim()) {
        setOutput('')
        setError('')
        return
      }

      setError('')
      generateAscii(text, font, preserveWhitespace)
        .then((result) => {
          if (active) setOutput(result)
        })
        .catch((cause: unknown) => {
          if (!active) return
          setOutput('')
          setError(
            cause instanceof Error
              ? cause.message
              : 'Unable to generate ASCII art for this input.',
          )
        })
    }, 120)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [text, font, preserveWhitespace])

  return {
    output: text.trim() ? output : '',
    error: text.trim() ? error : '',
  }
}
