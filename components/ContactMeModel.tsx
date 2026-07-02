import { motion, AnimatePresence } from "motion/react"
import type { Dispatch, SetStateAction } from "react"

type Props = {
    open: boolean
    setOpen: Dispatch<SetStateAction<boolean>>
}

function ContactModel({ open, setOpen }: Props) {
    return (
        <AnimatePresence >
            {open && (
                <motion.div
                    animate={{
                        transition:{
                            staggerChildren: 1
                        }
                    }}
                    className="fixed inset-0 z-40"
                >

                    <motion.div
                        onClick={() => setOpen(false)}
                        className="absolute inset-0 bg-black/80"
                        initial={{
                            y: 0,
                            opacity: 0,
                            backdropFilter: "blur(0px)"
                        }}
                        animate={{
                            y: 0,
                            opacity: 1,
                            backdropFilter: "blur(5px)"
                        }}
                        transition={{
                            duration: 0.3,
                            ease : "circIn"
                        }}
                    />


                    <motion.div
                        initial={{
                            x: -1000,
                            opacity: 0
                        }}
                        animate={{
                            x: 0,
                            opacity: 1
                        }}
                        exit={{
                            x: "100%",
                            opacity: 0
                        }}
                        transition={{
                            duration: 1,
                            delay: 0.7,
                            type: "spring",
                            stiffness: 300,
                            damping: 10
                        }}
                        className="
                        absolute
                        top-1/2
                        left-1/2
                        -translate-x-1/2
                        -translate-y-1/2
                        w-125
                        h-125
                        bg-white
                        rounded-3xl
                        p-8
                        z-50
                        "
                    >
                        <button
                            onClick={() => setOpen(false)}
                            className="absolute right-5 top-5"
                        >
                            ✕
                        </button>

                        <h1 className="text-3xl font-bold border-b-2 border-b-black pb-6">
                            Contact Me
                        </h1>
                        <div className="mt-3">
                            your form here
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default ContactModel