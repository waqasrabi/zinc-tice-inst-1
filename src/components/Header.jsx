
import { useState } from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="logo">
        <span>Zinc-Tice</span>
        <small>Institute</small>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? '✕' : '☰'}
      </button>

      <nav className={isMenuOpen ? 'nav-links open' : 'nav-links'}>
  <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
  <a href="#highlights" onClick={() => setIsMenuOpen(false)}>Why Us</a>
  <a href="#about-Institute" onClick={() => setIsMenuOpen(false)}>About</a>
  <a href="#courses" onClick={() => setIsMenuOpen(false)}>Courses</a>
  <a href="#admissions" onClick={() => setIsMenuOpen(false)}>Admissions</a>
  <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
</nav>
    </header>
  )
}

export default Header
