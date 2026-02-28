import React from 'react'

const skills = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
  Backend: ['Node.js', 'Express'],
  Database: ['MongoDB'],
  Tools: ['Git', 'Figma']
}

export default function Skills() {
  return (
    <div>
      <p className="section-kicker">Skills</p>
      <h2 className="section-title">Modern stack for end-to-end web development.</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="card-base p-5">
            <p className="text-sm font-semibold text-app-text">{group}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="skill-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
