import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Overlay() {
  const [scrolled, setScrolled] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.body.offsetHeight - window.innerHeight)
      setScrolled(scrollPercent)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentSection = Math.min(6, Math.floor(scrolled * 7))

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-6 md:p-12 w-full h-full">
      {/* Header */}
      <header className="flex justify-between items-start pointer-events-auto w-full">
        <div className="bg-black/40 backdrop-blur-md p-4 rounded-lg border border-white/10">
          <h1 className="text-2xl font-bold tracking-tighter glitch-text text-white leading-none" data-text="ABDELKRIM GHEBOULI">
            ABDELKRIM GHEBOULI
          </h1>
          <p className="text-[10px] text-secondary font-mono mt-2 uppercase tracking-[0.3em]">
            SAP CONSULTANT / BACKEND DEVELOPER
          </p>
        </div>
        <nav className="hidden lg:flex bg-black/40 backdrop-blur-md p-4 rounded-lg border border-white/10 space-x-8 text-[10px] font-mono tracking-[0.2em] uppercase">
          {['Home', 'Expertise', 'Skills', 'Experience', 'Projects', 'Contact'].map((item, i) => (
            <button
              key={item}
              onClick={() => window.scrollTo({top: window.innerHeight * i * 1.5, behavior: 'smooth'})}
              className="hover:text-primary transition-colors cursor-pointer text-white/70"
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      {/* Progress Indicator */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden md:flex flex-col space-y-6">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className={`w-[2px] h-10 transition-all duration-700 ${currentSection >= i ? 'bg-primary scale-x-150 shadow-[0_0_15px_#007AFF]' : 'bg-white/10'}`}
          />
        ))}
      </div>

      {/* Footer / Current Section */}
      <footer className="flex flex-col md:flex-row justify-between items-end pointer-events-auto w-full gap-6">
        <div className="max-w-xl bg-black/60 backdrop-blur-xl p-6 rounded-xl border border-white/10 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="text-[12px] font-mono text-white/90 uppercase leading-relaxed tracking-wider"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-primary font-black text-lg">/0{currentSection + 1}</span>
                <div className="h-[1px] w-12 bg-primary/50" />
              </div>
              {getSectionDescription(currentSection)}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="text-right flex flex-col items-end gap-6">
          <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10">
            <p className="text-[10px] font-mono text-secondary uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Location: Algeria [28.0339° N, 1.6596° E]
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <a
              href="https://linkedin.com/in/abdelkrim-ghebouli"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono text-white/60 hover:text-primary transition-all tracking-[0.2em] bg-white/5 hover:bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg border border-white/5"
            >
              LINKEDIN
            </a>
            <a
              href="mailto:abdelkrimghebouli.34@gmail.com"
              className="text-xs font-bold border-2 border-primary/30 text-white bg-primary/20 backdrop-blur-xl px-8 py-4 hover:bg-primary hover:text-black transition-all hover:tracking-[0.2em] rounded-lg shadow-[0_0_20px_rgba(0,122,255,0.2)]"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function getSectionDescription(index) {
  const descriptions = [
    "Exploring the nexus of SAP S/4HANA and high-performance backend engineering. Digital transformation at scale.",
    "Certified SAP Associate delivering business process integration and ERP deployment strategies for the modern enterprise.",
    "Architecting scalable backend solutions using Laravel, Java, and ABAP Cloud. Data-driven decision support systems.",
    "Proven track record in ERP support and data analytics at Géant Electronics, enhancing operational efficiency through automation.",
    "Featured Project: Olive Palace Digital Platform - Pioneering Algeria's first digital olive industry ecosystem.",
    "Holding certifications in TS410, S4C03, and ABAP Cloud, ensuring adherence to international SAP consulting standards.",
    "Available for international consulting roles and enterprise-grade software development collaborations."
  ]
  return descriptions[index] || descriptions[0]
}
