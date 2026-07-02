import {
  motion,
  useScroll,
  useSpring,
} from "motion/react"

import { useRef } from "react"

const timeline = [
  {
    year: "2023",
    title: "Started Programming",
    desc: "Learned C++, DSA and web fundamentals.",
  },
  {
    year: "2024",
    title: "Full Stack Development",
    desc: "Built React + Node + PostgreSQL apps.",
  },
  {
    year: "2025",
    title: "System Design",
    desc: "Worked with Docker, Redis, Kafka and scalable architecture.",
  },
  {
    year: "2026",
    title: "Building Production Projects",
    desc: "Creating portfolio, SaaS products and preparing for interviews.",
  },
]

function Experiences() {
  const ref = useRef(null)

  const { scrollYProgress } =
    useScroll({
      target: ref,
      offset: [
        "start end",
        "end center",
      ],
    })

  const scaleY =
    useSpring(scrollYProgress, {
      stiffness: 100,
      damping: 25,
    })

  return (
    <section
      ref={ref}
      className="
      relative
      min-h-screen
      bg-[#111111]
      text-white
      py-32
      mt-12
      overflow-hidden
      "
    >
      {/* Entire section animation */}
      <motion.div
        initial={{
          x: -1200,
          opacity: 0,
        }}
        animate={{
          x: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="
        max-w-6xl
        mx-auto
        px-6
        "
      >
        <h1
          className="
          text-5xl
          font-bold
          mb-24
          "
        >
          My Journey
        </h1>

        <div className="relative">

          {/* Background line */}
          <div
            className="
            absolute
            left-1/2
            top-0
            h-full
            w-[2px]
            bg-white/20
            -translate-x-1/2
            "
          />

          {/* Animated line */}
          <motion.div
            style={{
              scaleY,
            }}
            className="
            absolute
            left-1/2
            top-0
            h-full
            w-[2px]
            bg-white
            origin-top
            -translate-x-1/2
            "
          />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x:
                  i % 2 === 0
                    ? -250
                    : 250,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.6,
              }}
              className={`
              relative
              flex
              mb-32
              ${
                i % 2 === 0
                  ? "justify-start"
                  : "justify-end"
              }
              `}
            >
              <div
                className="
                w-[42%]
                rounded-3xl
                bg-white/5
                border
                border-white/10
                p-8
                backdrop-blur-sm
                "
              >
                <p
                  className="
                  text-5xl
                  font-bold
                  text-[#f3e8d9]
                  "
                >
                  {item.year}
                </p>

                <h2
                  className="
                  mt-4
                  text-2xl
                  font-semibold
                  "
                >
                  {item.title}
                </h2>

                <p
                  className="
                  mt-3
                  text-gray-300
                  "
                >
                  {item.desc}
                </p>
              </div>

              {/* Dot */}
              <motion.div
                initial={{
                  scale: 0,
                }}
                whileInView={{
                  scale: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="
                absolute
                left-1/2
                top-10
                -translate-x-1/2
                w-5
                h-5
                rounded-full
                bg-[#f3e8d9]
                "
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
      
    </section>
  )
}

export default Experiences