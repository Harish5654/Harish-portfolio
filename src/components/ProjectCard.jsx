import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project, reverse = false }) {
  const [imageError, setImageError] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="project-card"
    >
      <div className={reverse ? 'order-2' : ''}>
        <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-4 text-muted">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span key={item} className="skill-pill">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-app-text">What I solved</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {project.solved.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {Array.isArray(project.metrics) && project.metrics.length > 0 ? (
          <div className="mt-5">
            <p className="text-sm font-semibold text-app-text">Impact metrics</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.metrics.map((metric) => (
                <span key={metric} className="metric-pill">
                  {metric}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-7 flex flex-wrap gap-3">
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline">
            GitHub
          </a>
          <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
            Live Demo
          </a>
        </div>
      </div>

      <div className={reverse ? 'order-1' : ''}>
        <div className="project-mockup">
          <div className="mockup-top">
            <span />
            <span />
            <span />
          </div>
          {!imageError && project.previewImage ? (
            <img
              src={project.previewImage}
              alt={`${project.title} preview`}
              className="mockup-image"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="mockup-screen">Project Preview</div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
