import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import WorkingOn from './components/WorkingOn'
import Contact from './components/Contact'
import Footer from './components/Footer'

const sectionFade = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, ease: 'easeOut' }
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-app-bg text-app-text transition-colors duration-300">
      <AnimatePresence>
        {isLoading ? (
          <motion.div
            key="loader"
            className="fixed inset-0 z-50 grid place-items-center bg-app-bg"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
          >
            <motion.div
              className="h-11 w-11 rounded-full border-2 border-accent/25 border-t-accent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Navbar theme={theme} setTheme={setTheme} />

      <main className="mx-auto max-w-[1100px] px-6 sm:px-8">
        <Hero />
        <motion.section id="about" className="section-space" {...sectionFade}>
          <About />
        </motion.section>
        <motion.section id="experience" className="section-space" {...sectionFade}>
          <Experience />
        </motion.section>
        <motion.section id="projects" className="section-space" {...sectionFade}>
          <Projects />
        </motion.section>
        <motion.section id="skills" className="section-space" {...sectionFade}>
          <Skills />
        </motion.section>
        <motion.section id="working-on" className="section-space" {...sectionFade}>
          <WorkingOn />
        </motion.section>
        <motion.section id="contact" className="section-space" {...sectionFade}>
          <Contact />
        </motion.section>
      </main>

      <Footer />
    </div>
  )
}
