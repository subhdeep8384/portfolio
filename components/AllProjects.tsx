import {
  motion,
  useScroll,
  useTransform,
} from "motion/react"

import { useRef, useState } from "react"

import { projects } from "../data/project"
import ProjectCard from "../components/ProjectCard"
import PreviewPanel from "../components/PreviewPanel"
import Experiences from "../components/Experiences"

function AllProjects() {
  const containerRef =
    useRef(null)

  const [active, setActive] =
    useState(projects[0])

  const { scrollYProgress } =
    useScroll({
      target: containerRef,
      offset: [
        "start start",
        "end end",
      ],
    })

  // move only horizontally
  const x =
    useTransform(
      scrollYProgress,
      [0, 1],
      ["0vw", "-100vw"]
    )

  return (
    <section
      ref={containerRef}
      className="
      relative
      h-[200vh]
      bg-[#f3e8d9]
      overflow-hidden
      "
    >
      <div
        className="
        sticky
        top-0
        h-screen
        overflow-hidden
        "
      >
        <motion.div
          style={{ x }}
          className="
          flex
          w-[200vw]
          h-screen
          "
        >
          {/* PAGE 1 */}
          <div
            className="
            w-screen
            grid
            grid-cols-12
            px-7
            "
          >
            <div
              className="
              col-span-12
              sm:col-span-6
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

            <div
              className="
              hidden
              sm:flex
              sm:col-span-1
              justify-center
              "
            />

            <div
              className="
              hidden
              sm:flex
              sm:col-span-5
              "
            >
              <PreviewPanel
                project={active}
              />
            </div>
          </div>

          {/* PAGE 2 */}
          <div
            className="
            w-screen
            shrink-0
            "
          >
            <Experiences />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AllProjects