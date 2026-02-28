import React from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
]

export default function Navbar({ theme, setTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-app-border bg-app-glass backdrop-blur-md">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4 sm:px-8">
        <a href="#hero" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <img src="/logo-mark.svg" alt="Harish C logo" className="logo-mark" />
          <span>Harish C</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <a key={item.href} href={item.href} className="link-muted text-sm">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="/resume.pdf" download className="btn btn-outline hidden sm:inline-flex">
            Harish_C_Resume.pdf
          </a>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="btn btn-outline text-sm"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  )
}
