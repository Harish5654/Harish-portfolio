import React from 'react'

const items = [
  'Learning DevOps',
  'Improving React performance',
  'Building scalable backend systems'
]

export default function WorkingOn() {
  return (
    <div>
      <p className="section-kicker">What I&apos;m Working On</p>
      <h2 className="section-title">Consistent growth through focused practice.</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item} className="card-base p-4 text-sm text-muted">
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
