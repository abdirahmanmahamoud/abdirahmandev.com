import { data } from "@/lib/data"
import Image from "next/image"
import { Button } from "./ui/button"
import Link from "next/link"
import { FaGithub } from "react-icons/fa6"
import { TbWorld } from "react-icons/tb"

const Projects = () => {
  return (
    <div className="mx-auto w-full px-5 py-4 pb-7 lg:px-24">
      <h1 className="text-4xl font-bold tracking-tight lg:text-3xl">
        My Projects
      </h1>
      <p className="text-lg text-muted-foreground">
        Here are some of my projects:
      </p>
      <div className="mt-4 grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.projects.map((project, index) => (
          <div
            className="w-full shadow-lg hover:shadow-sm dark:shadow-zinc-200/5"
            key={index}
          >
            <Image
              src={project.image}
              alt={project.name}
              width={500}
              height={550}
            />
            <div className="w-full px-2 py-3">
              <h1 className="text-2xl font-bold tracking-tight lg:text-2xl">
                {project.name}
              </h1>
              <p className="text-lg text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-3 gap-3">
                {project.github && (
                  <Button variant="outline" asChild>
                    <Link href={project.github}>
                      <FaGithub className="size-5" />
                      GitHub
                    </Link>
                  </Button>
                )}
                {project.url && (
                  <Button variant="outline" asChild>
                    <Link href={project.url}>
                      <TbWorld className="size-5" />
                      Website
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
