import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onLoadComplete }) {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const name = "PUNEET RAO"
  const half = 7

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => { setIsComplete(true); setTimeout(onLoadComplete, 800) }, 400)
          return 100
        }
        return Math.min(prev + Math.random() * 8 + 2, 100)
      })
    }, 100)
    return () => clearInterval(interval)
  }, [onLoadComplete])

  const filledLetters = Math.floor((progress / 100) * name.length)
  const Letter = ({ char, i }) => (
    <span className={`text-4xl lg:text-7xl font-bold inline-block ${char === ' ' ? 'w-4' : ''}`} style={{ color: i < filledLetters ? '#000' : '#e5e5e5', transition: 'color 0.3s' }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  )

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-white" exit={{ transition: { duration: 0.8 } }}>
          <motion.div className="flex items-center justify-center" exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            {name.split('').map((c, i) => <Letter key={i} char={c} i={i} />)}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
