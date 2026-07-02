import { motion } from "motion/react"

function SecondPage() {
  return (
    <section
      className="
      min-h-screen
      w-full
      overflow-x-hidden

      bg-[#0d0d0d]
      text-white
      "
    >
      <div
        className="
        min-h-screen

        grid
        grid-cols-1
        lg:grid-cols-12
        "
      >
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{
            once: false,
            amount: 0.5,
          }}
          className="
          lg:col-span-8

          px-6
          py-20

          sm:px-10
          lg:px-20

          flex
          flex-col
          justify-center

          min-w-0
          "
        >
          <p
            className="
            text-orange-400
            uppercase
            tracking-[6px]
            mb-8
            "
          >
            About
          </p>

          <h1
            className="
            font-black
            leading-[0.9]

            text-[3rem]
            sm:text-[4rem]
            lg:text-[8rem]

            break-words
            "
          >
            BUILDING
            <br />
            DIGITAL
            <br />
            EXPERIENCES
          </h1>

          <p
            className="
            mt-12
            max-w-2xl

            text-zinc-400
            text-base
            sm:text-lg

            leading-8
            "
          >
            I’m a Full Stack Developer passionate about building modern,
            scalable, and responsive applications.

            I enjoy transforming ideas into real products by combining
            elegant frontend experiences with reliable backend systems and
            smooth interactions.
          </p>

          <div
            className="
            mt-16

            flex
            flex-wrap
            gap-10
            "
          >
            <div>
              <h2 className="text-4xl sm:text-6xl font-black">10+</h2>
              <p className="text-zinc-500">Projects</p>
            </div>

            <div>
              <h2 className="text-4xl sm:text-6xl font-black">4+</h2>
              <p className="text-zinc-500">Years</p>
            </div>

            <div>
              <h2 className="text-4xl sm:text-6xl font-black">∞</h2>
              <p className="text-zinc-500">Curiosity</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{
            once: false,
            amount: 0.5,
          }}
          className="
          hidden
          lg:flex

          lg:col-span-4

          relative

          bg-[#ece8e1]
          text-black

          p-10

          flex-col
          justify-between

          min-w-0
          "
        >
          <div>
            <div
              className="
              text-sm
              tracking-[6px]
              text-zinc-500
              "
            >
              CURRENT STACK
            </div>

            <div
              className="
              mt-10
              flex
              flex-wrap
              gap-4
              "
            >
              {[
                "React",
                "TypeScript",
                "Node",
                "Mongo",
                "Tailwind",
                "GSAP",
                "Java",
              ].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{
                    scale: 1.08,
                    rotate: -2,
                  }}
                  className="
                  px-6
                  py-3
                  rounded-full
                  bg-black
                  text-white
                  "
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div
              className="
              text-[5rem]
              lg:text-[7rem]

              font-black
              leading-none
              "
            >
              2
            </div>

            <p className="text-zinc-500">
              ABOUT SECTION
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SecondPage