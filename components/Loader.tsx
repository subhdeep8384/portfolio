import { motion, AnimatePresence } from "motion/react"
import Wait from "./screen"
type Props = {
  loading: boolean
}

function Loader({ loading }: Props) {
  return (
    <AnimatePresence>

      <motion.div
        key={loading ? "loading" : "transition"}
        className="fixed inset-0 z-[9999] bg-black"
        initial={{
          x: 0
        }}
        animate={{
          x: loading ? 0 : "100%"
        }}
        exit={{
          y: "0%"
        }}
        transition={{
          duration: 1.2,
          ease: [0.87, 1, 0.13, 0.1]
        }}
      >

        {loading && (
          <div className="h-full flex items-center justify-center text-white">
            <motion.h1
              animate={{
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.2
              }}
              className="text-5xl font-bold"
            >
              <Wait />
            </motion.h1>
          </div>
        )}

      </motion.div>

    </AnimatePresence>
  )
}

export default Loader