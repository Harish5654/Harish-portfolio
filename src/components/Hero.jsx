import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const imageSources = ['/profile.jpg', '/profile.jpeg', '/profile.png', '/profile.webp']
  const [imageIndex, setImageIndex] = useState(0)
  const [showFallback, setShowFallback] = useState(false)

  return (
    <section id="hero" className="section-space pb-8 pt-20 sm:pt-24">
      <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="mb-5 text-sm font-medium tracking-wide text-accent">
            BE CSE Student | Software Developer
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Hi, I&apos;m Harish - I build scalable web applications.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
            I build full-stack web applications using MERN stack with focus on performance and user
            experience.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              View Work
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px]">
          {!showFallback ? (
            <img
              src={imageSources[imageIndex]}
              alt="Harish C profile"
              className="profile-photo"
              onError={() => {
                if (imageIndex < imageSources.length - 1) {
                  setImageIndex((current) => current + 1)
                  return
                }
                setShowFallback(true)
              }}
            />
          ) : (
            <div className="profile-fallback">HC</div>
          )}
        </div>
      </div>
    </section>
  )
}
