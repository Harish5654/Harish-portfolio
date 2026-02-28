import React from 'react'

export default function Contact() {
  return (
    <div>
      <p className="section-kicker">Contact</p>
      <h2 className="section-title">Let&apos;s build something useful together.</h2>
      <p className="mt-4 max-w-2xl text-muted">
        Open to internships, freelance work, and developer collaborations.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <a href="mailto:harishchinnaraj2003@gmail.com" className="card-base p-5">
          <p className="text-xs uppercase tracking-widest text-muted">Email</p>
          <p className="mt-2 text-sm font-medium">harishchinnaraj2003@gmail.com</p>
        </a>
        <a href="https://github.com/Harish5654" target="_blank" rel="noreferrer" className="card-base p-5">
          <p className="text-xs uppercase tracking-widest text-muted">GitHub</p>
          <p className="mt-2 text-sm font-medium">github.com/Harish5654</p>
        </a>
        <a
          href="https://www.linkedin.com/in/harish-c-503b61344/"
          target="_blank"
          rel="noreferrer"
          className="card-base p-5"
        >
          <p className="text-xs uppercase tracking-widest text-muted">LinkedIn</p>
          <p className="mt-2 text-sm font-medium">harish-c-503b61344</p>
        </a>
        <div className="card-base p-5">
          <p className="text-xs uppercase tracking-widest text-muted">Location</p>
          <p className="mt-2 text-sm font-medium">Coimbatore, Tamil Nadu, India</p>
        </div>
        <div className="card-base p-5">
          <p className="text-xs uppercase tracking-widest text-muted">Availability</p>
          <p className="mt-2 text-sm font-medium">Internship / Freelance / Full-time</p>
        </div>
      </div>
    </div>
  )
}
