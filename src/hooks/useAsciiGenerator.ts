import { useEffect, useRef, useState } from 'react'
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
  const previousFont = useRef(font)

  useEffect(() => {
    let active = true
    const delay = previousFont.current === font ? 120 : 0
    previousFont.current = font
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
    }, delay)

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
