import { Heart } from 'lucide-react'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <span>© {currentYear} ASCII Studio</span>
      <span className="footer-credit">Powered by <strong>FIGlet</strong> <Heart size={12} /></span>
      <span className="footer-note">Made for the love of text.</span>
    </footer>
  )
}
