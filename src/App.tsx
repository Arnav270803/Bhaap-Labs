import { motion } from 'motion/react'

function App() {
  return (
    <main className="flex min-h-svh items-center justify-center">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-4xl font-semibold tracking-tight"
      >
        Bhaap Labs
      </motion.h1>
    </main>
  )
}

export default App
