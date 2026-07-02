import { motion } from "motion/react"
import { useState, type MouseEvent } from "react"
import ContactModel from "./ContactMeModel"
function navBar() {
    const [pos, setPos] = useState({ x: 0, y: 0 })
    const [mouse, setMouse] = useState({ x: 0, y: 0 })
    const [contactModelOpen , setContactModelOpen] = useState<boolean>(false)

    function handleMove(e: MouseEvent<HTMLButtonElement>) {
        const rect = e.currentTarget.getBoundingClientRect()

        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2

        setPos({
            x: x * 0.3,
            y: y * 0.3
        })

        setMouse({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        })
    }

    function handleLeave() {
        setPos({
            x: 0,
            y: 0
        })
    }

    return (
        <>
        {contactModelOpen && <ContactModel open={contactModelOpen } setOpen={setContactModelOpen}/>}
        <motion.nav className="flex justify-between w-full px-10 py-4  top-0 left-0 z-10   ">
            <motion.ul
                initial="hidden"
                animate="show"
                transition={{
                    staggerChildren: 0.7
                }}
                className="flex justify-between items-center w-full"
                >
                <motion.li
                    className="text-2xl font-extrabold"
                    variants={{
                        hidden: {
                            y: -100,
                            opacity: 0
                        },
                        show: {
                            y: 0,
                            opacity: 1
                        }
                    }}
                    >
                    Full Stack developer
                </motion.li>

                <motion.li
                    variants={{
                        hidden: {
                            y: -100,
                            opacity: 0
                        },
                        show: {
                            y: 0,
                            opacity: 1
                        }
                    }}
                    >
                    <motion.button
                    onClick={() => setContactModelOpen(value => !value)}
                    onMouseMove={handleMove}
                    onMouseLeave={handleLeave}
                    animate={pos}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20
                    }}
                    className="
                    text-white
                    relative
                    overflow-hidden
                    px-5
                    py-2
                    rounded-2xl
                    bg-slate-500
                    font-bold
                    "
                    >
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            animate={{
                                background: `radial-gradient(
                                    100px circle at ${mouse.x}px ${mouse.y}px,
                                    rgba(255,255,255,0.5),
                                    transparent
                                    )`
                                }}
                                />

                        <span className="relative z-10">
                            Contact me
                        </span>
                    </motion.button>
                </motion.li>
            </motion.ul>
        </motion.nav>
    </>
    )
}

export default navBar