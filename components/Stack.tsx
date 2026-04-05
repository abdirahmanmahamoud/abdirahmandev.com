import { data } from "@/lib/data"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"

const Stack = () => {
  return (
    <div className="mx-auto w-full px-5 py-4 pb-7 lg:px-24">
      <h1 className="text-4xl font-bold tracking-tight lg:text-3xl">
        My Stack
      </h1>
      <div className="mt-4 grid grid-cols-10 gap-4 md:grid-cols-12 lg:grid-cols-24">
        {data.stack.map((item, index) => (
          <Tooltip key={index}>
            <TooltipTrigger>
              <item.icon className="size-9" />
            </TooltipTrigger>
            <TooltipContent>
              <p>{item.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  )
}

export default Stack
