import { data } from "@/lib/data"
import Image from "next/image"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import Link from "next/link"

const CreateVideo = () => {
  return (
    <div className="mx-auto w-full px-5 py-4 pb-7 lg:px-24">
      <h1 className="text-4xl font-bold tracking-tight lg:text-3xl">
        Create Video
      </h1>
      <p className="text-lg text-muted-foreground">my created video content</p>
      <div className="mt-4 grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.youtube.map((video, index) => (
          <div
            className="w-full shadow-lg hover:shadow-sm dark:shadow-zinc-200/5"
            key={index}
          >
            <div className="relative h-[240px] w-full">
              <Link href={video.url}>
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="absolute right-2 bottom-2">
                <span className="bg-black/25 px-2 py-1 text-white">
                  {video.time}
                </span>
              </div>
            </div>
            <div className="flex w-full items-start gap-3 px-4 py-3">
              <div className="relative h-10 w-10">
                <Link href={video.channel.url}>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={video.channel.image} />
                    <AvatarFallback className="text-lg">
                      {video.channel.name.split(" ")[0][0]}
                    </AvatarFallback>
                  </Avatar>
                </Link>
              </div>
              <div className="flex flex-col">
                <h1 className="text-md line-clamp-2 tracking-tight lg:text-lg">
                  <Link href={video.url}>{video.title}</Link>
                </h1>
                <p className="text-lg text-muted-foreground">
                  <Link href={video.channel.url}>{video.channel.name}</Link>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CreateVideo
