import {motion } from "motion/react"
type Project = {
  projectname: string
  techstack: string[]
  description: string
  image: string
  githubrepo: string
  livelink: string
}

function PreviewPanel({
  project 
} :{
    project : Project
}) {
  return (
    <div
      className="
      sticky
      top-20
      h-[70vh]
      w-[70vw]
      rounded-3xl
      overflow-hidden
      "
    >
      <motion.img
        key={project.image}
        src={project.image}
        initial={{
          opacity: 0,
          scale: .9
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        className="
        h-full
        w-full
        object-cover
        "
      />
    </div>
  )
}
export  default PreviewPanel