import { motion } from "motion/react"

const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.18
        }
    }
}

const item = {
    hidden: {
        opacity: 0,
        y: 40
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7
        }
    },    
}

function FirstPage() {
    return (
        <motion.section
          viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
       
            className="
            py-6
            h-screen
            w-full
            bg-[#ece8e1]
            relative
            overflow-hidden
            "
        >

            {/* Background */}
            <h1
                className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                text-[6rem]
                md:text-[12rem]
                lg:text-[18rem]
                font-black
                text-black/3
                pointer-events-none
                "
            >
                DEV
            </h1>

            <motion.div
              viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                variants={container}
                initial="hidden"
                animate="show"
                className="
                relative
                z-10

                min-h-[calc(100dvh-80px)]

                flex
                flex-col
                justify-center

                px-6
                py-10

                lg:flex-row
                lg:justify-between
                lg:items-center
                lg:px-20
                "
            >

                {/* LEFT */}
                <div className="flex-1 max-w-3xl">

                    <motion.p
                      viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                        variants={item}
                        className="
                        text-4xl
                        sm:text-6xl
                        lg:text-8xl
                        text-zinc-500
                        "
                    >
                        HELLO —
                    </motion.p>

                    <motion.h1
                      viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                        variants={item}
                        className="
                        mt-2
                        text-5xl
                        sm:text-7xl
                        lg:text-[8rem]
                        font-black
                        leading-none
                        "
                    >
                        I'M
                    </motion.h1>

                    <motion.h1
                      viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                        variants={item}
                        className="
                        text-[2.8rem]
                        sm:text-[4.5rem]
                        lg:text-[6rem]

                        font-black
                        leading-[0.9]
                        "
                    >
                        SHUBHODEEP
                        <br />
                        PAL
                    </motion.h1>

                    <motion.h2
                      viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                        variants={item}
                        className="
                        mt-5
                        text-xs
                        sm:text-base
                        lg:text-lg
                        tracking-[6px]
                        text-orange-500
                        "
                    >
                        FULL STACK DEVELOPER
                    </motion.h2>

                    <motion.p
                      viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                        variants={item}
                        className="
                        mt-6
                        max-w-xl
                        text-sm
                        sm:text-base
                        lg:text-lg
                        leading-8
                        text-zinc-700
                        "
                    >
                        Full Stack Developer focused on building fast,
                        scalable, and user-friendly web applications.
                        I enjoy turning ideas into real products.
                    </motion.p>

                    <motion.button
                      viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                        variants={item}
                        whileHover={{
                            scale: 1.05
                        }}
                        className="
                        mt-8
                        px-8
                        py-4
                        bg-black
                        text-white
                        rounded-full
                        "
                    >
                        VIEW PROJECTS →
                    </motion.button>
                </div>

                {/* IMAGE */}
                <motion.div
                  viewport={
                       {
                        once : false ,
                        amount : 0.5 ,
                       }
                    }
                    variants={item}
                    className="
                    flex-1
                    flex
                    justify-center
                    mt-12
                    lg:mt-0
                    "
                >
                    <img
                        src="/src/assets/Screenshot 2026-06-27 194717.png"
                        alt=""
                        className="
                        w-[260px]
                        sm:w-[340px]
                        lg:w-[520px]

                        rounded-[32px]
                        shadow-2xl
                        "
                    />
                </motion.div>

            </motion.div>

            {/* SCROLL */}
            <motion.div
              viewport={
                       {
                        once : false ,
                        amount : 1 ,
                       }
                    }
                variants={item}
                initial="hidden"
                animate="show"
                className="
                absolute
                bottom-6
                left-1/2
                -translate-x-1/2
                text-zinc-500
                "
            >
                ↓ Scroll
            </motion.div>

        </motion.section>
    )
}

export default FirstPage