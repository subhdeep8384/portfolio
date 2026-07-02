import { motion } from "motion/react"
import type { ProjectType } from "../data/project"
import type { Dispatch, SetStateAction } from "react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card"
import {  toast } from 'react-toastify';
type Project = {
  projectname: string
  techstack: string[]
  description: string
  image: string
  githubrepo: string
  livelink: string
}

function ProjectCard({
  project,
  setActive,
}: {
  project: Project
  setActive: Dispatch<SetStateAction<ProjectType>>
}) {
  return (
    <motion.div
    onClick= { () => window.open(
    project.livelink,
    "_blank"
  )} 
      className="w-full min-w-0"
      whileHover={{
        x: 20,
      }}
      onHoverStart={() => setActive(project)}
      initial={{
        opacity: 0,
        x: -60,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        amount: 0.4,
      }}
    >
      <Card className="mt-12">
        <CardHeader>
          <CardTitle>{project.projectname}</CardTitle>
          <div className="flex flex-wrap gap-2">
            {project.techstack.map((tech , i) =>{
              return(
                <p key={i} className="text-sm">
                  {tech}
                </p>
              )
            })}
          </div>
          <CardDescription>{project.description}</CardDescription>
          <CardAction onClick={
            () =>{
              if(project.githubrepo){

              }else{
                toast("As all this are build in turbo repo it cannot simply deployed in vercel")
              }
            }
          }>see live</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export default ProjectCard