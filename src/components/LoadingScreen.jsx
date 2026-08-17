import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-slate-950"
      aria-label="Loading"
      role="status"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-indigo-500/40 bg-slate-900 shadow-xl shadow-indigo-500/20"
      >
        <motion.span
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text font-mono text-3xl font-bold text-transparent"
        >
          {'</>'}
        </motion.span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-center"
      >
        <p className="font-mono text-sm font-semibold tracking-widest text-indigo-300">
          CHRISTIAN JOSEPH MALLARI
        </p>
        <p className="mt-1 font-mono text-xs tracking-wider text-slate-500">
          Loading portfolio<span className="animate-blink">_</span>
        </p>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="h-0.5 w-40 origin-left rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
        aria-hidden="true"
      />
    </motion.div>
  )
}
