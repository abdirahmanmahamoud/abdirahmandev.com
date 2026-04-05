import { data } from "@/lib/data"

const About = () => {
  return (
    <div className="mx-auto -mt-4 mb-12 w-full px-5 lg:-mt-12 lg:px-24">
      <div className="w-full lg:flex lg:items-center lg:justify-between">
        <div className="w-full lg:w-[93%]">
          <h1 className="text-4xl font-bold tracking-tight lg:text-3xl">
            About Me
          </h1>
          <p className="mt-4 font-sans text-xl text-muted-foreground lg:text-2xl">
            {data.about}
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
