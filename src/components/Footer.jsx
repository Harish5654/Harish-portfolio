import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-app-border py-8">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-3 px-6 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p>© {new Date().getFullYear()} Harish C. All rights reserved.</p>
        <a href="/resume.pdf" download className="link-muted">
          Download Harish_C_Resume.pdf
        </a>
      </div>
    </footer>
  )
}
