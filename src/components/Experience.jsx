import React from 'react'

const items = [
  {
    title: 'Education',
    subtitle: 'B.E. Computer Science Engineering',
    details:
      'Focused on software engineering fundamentals, problem solving, and building production-ready web applications.'
  },
  {
    title: 'Experience',
    subtitle: 'Project-driven development',
    details:
      'Built and deployed full-stack apps with authentication, payments, analytics, and responsive UI across devices.'
  },
  {
    title: 'Certifications',
    subtitle: 'Technical upskilling',
    details:
      'Continuously learning through practical implementation in MERN, system design basics, and frontend performance.'
  }
]

export default function Experience() {
  return (
    <div>
      <p className="section-kicker">Experience & Education</p>
      <h2 className="section-title">Foundation, execution, and continuous growth.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="card-base p-5">
            <p className="text-xs uppercase tracking-widest text-muted">{item.title}</p>
            <h3 className="mt-2 text-base font-semibold text-app-text">{item.subtitle}</h3>
            <p className="mt-3 text-sm text-muted">{item.details}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
