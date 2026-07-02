import {
  motion,
  useScroll,
  useSpring,
} from "motion/react"

import { useRef, useState } from "react"
import { projects } from "../data/project"
import ProjectCard from "../components/ProjectCard"
import PreviewPanel from "../components/PreviewPanel"
import Experiences from "./Experiences"
function ThirdPage() {
  const ref = useRef(null)

  const [active, setActive] =
    useState(projects[0])

  const { scrollYProgress } =
    useScroll({
      target: ref,
      offset: [
        "start start",
        "end end",
      ],
    })

  const scaleY =
    useSpring(scrollYProgress)

  return (
    <section
      ref={ref}
      className="
      min-h-full
      bg-[#f3e8d9]
      text-white
      "
    >
      <div
        className="
        grid
        grid-cols-12
        px-7
        "
      >
        {/* LEFT */}
        <div
          className="
          col-span-12
          sm:col-span-6
          px-1
          "
        >
          {projects.map((p, i) => (
            <ProjectCard
          
              key={i}
              project={p}
              setActive={setActive}
            />
          ))}
        </div>

        {/* CENTER */}
        <div
          className="
          hidden
          sm:flex
          sm:col-span-1
          relative
          justify-center
          "
        >
          <div
            className="
            absolute
            w-0.5
            h-full
            bg-white/10
            "
          />

          <motion.div
            style={{
              scaleY,
            }}
            className="
            absolute
            w-0.5
            h-full
            bg-white
            origin-top
            "
          />
        </div>

        {/* RIGHT */}
        <div
          className="
          hidden
          sm:flex
          sm:col-span-5
          w-full
          "
        >
          <PreviewPanel
            project={active}
          />
        </div>
      </div>
      <Experiences />
    </section>
  )
}

export default ThirdPage