import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Experience from './components/Experience'
import Overlay from './components/Overlay'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <main className="relative w-full h-[1000vh] bg-[#050505]">
      <div className="fixed inset-0 z-0">
        <Experience />
      </div>
      <Overlay />
    </main>
  )
}

export default App
