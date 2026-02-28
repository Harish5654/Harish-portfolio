import React from 'react'
import ProjectCard from './ProjectCard'

const projects = [
  {
    title: 'TNPSC Materials E-commerce Website',
    description:
      'Built a full-stack e-commerce platform for selling digital study materials with secure Razorpay payment integration and automated PDF delivery.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    solved: [
      'Reduced manual distribution of PDFs',
      'Automated payment and instant delivery workflow',
      'Improved user purchase experience'
    ],
    metrics: ['2-step payment-delivery flow', '5+ checkout edge cases handled', '10,000+ learners target scale'],
    github: 'https://github.com/Harish5654',
    demo: 'https://tnpsc-materials.onrender.com',
    previewImage: '/tnpsc-preview.png'
  },
  {
    title: 'Online Mock Test Platform',
    description:
      'Built a timed assessment platform with role-based access, auto scoring, and analytics for students and admins.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    solved: [
      'Enabled structured exam practice at scale',
      'Cut manual test evaluation through auto scoring',
      'Improved learning insights with result analytics'
    ],
    metrics: ['2 roles: student + admin', '40% faster evaluation workflow', '100-question timed test support'],
    github: 'https://github.com/Harish5654',
    demo: 'https://your-live-demo.com',
    previewImage: '/mock-test-preview.svg'
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'Designed and developed a modern single-page developer portfolio with a performance-first approach and clean UX.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    solved: [
      'Created a clear developer brand presence',
      'Improved project discoverability for recruiters',
      'Delivered polished UI across mobile and desktop'
    ],
    metrics: ['6 core sections with clean UX', '100% responsive layout', '1-click resume download'],
    github: 'https://github.com/Harish5654',
    demo: 'https://your-live-demo.com',
    previewImage: '/portfolio-preview.svg'
  }
]

export default function Projects() {
  return (
    <div>
      <p className="section-kicker">Projects</p>
      <h2 className="section-title">Selected work focused on product quality and scale.</h2>
      <p className="mt-4 max-w-2xl text-muted">
        Each project is built with strong fundamentals, clean architecture, and user-centered
        thinking.
      </p>

      <div className="mt-10 space-y-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </div>
  )
}
