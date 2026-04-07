"use client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { data } from "@/lib/data"
import {
  FaLocationDot,
  FaLink,
  FaClock,
  FaEnvelope,
  FaMars,
} from "react-icons/fa6"
import { useEffect, useState } from "react"
import ModeToggle from "./ModeToggle"

const Hore = () => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: data.timezone,
  })

  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

  // Calculation: Compare data.timezone (Me) with userTimeZone (Reference)
  const getOffset = (tz: string) => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "shortOffset",
    }).formatToParts(time)
    const offset = parts.find((p) => p.type === "timeZoneName")?.value || ""
    const match = offset.match(/[+-]\d+/)
    return match ? parseInt(match[0], 10) : 0
  }

  const myOffset = getOffset(data.timezone)
  const refOffset = getOffset(userTimeZone)
  const diff = myOffset - refOffset

  const timeDifference =
    diff === 0
      ? "Local time"
      : `${Math.abs(diff)}h ${diff > 0 ? "ahead" : "behind"}`

  return (
    <>
      <ModeToggle />
      <div className="mx-auto w-full px-5 py-32 lg:px-24">
        <div className="w-full lg:flex lg:items-center lg:justify-between">
          <div className="w-full lg:w-1/2">
            <h1 className="text-4xl font-bold tracking-tight lg:text-7xl">
              Hi, I'm {data.name}
            </h1>
            <p className="mt-4 font-sans text-xl text-muted-foreground lg:text-2xl">
              {data.title}
            </p>
          </div>
          <div className="mt-12 flex w-full items-center justify-center lg:-mt-20 lg:w-1/2">
            <Avatar className="size-64 shadow-2xl lg:size-72">
              <AvatarImage src={data.image} />
              <AvatarFallback className="text-7xl">
                {data.initials}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="mt-16 grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:w-2/3 xl:w-1/2">
          {/* Location */}
          <div className="group flex items-center space-x-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-muted-foreground/45">
              <FaLocationDot className="size-5" />
            </div>
            <p className="font-mono text-[15px] tracking-tight">
              {data.location}
            </p>
          </div>

          {/* Time */}
          <div className="group flex items-center space-x-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-muted-foreground/45">
              <FaClock className="size-5" />
            </div>
            <div className="flex items-center space-x-2 font-mono text-[15px] tracking-tight">
              <span>{formattedTime}</span>
              <span className="text-accent-foreground/65">
                // {timeDifference}
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="group flex items-center space-x-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-muted-foreground/45">
              <FaEnvelope className="size-5" />
            </div>
            <p className="font-mono text-[15px] tracking-tight">{data.email}</p>
          </div>

          {/* Website */}
          <div className="group flex items-center space-x-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-muted-foreground/45">
              <FaLink className="size-5" />
            </div>
            <p className="font-mono text-[15px] tracking-tight">
              {data.website}
            </p>
          </div>

          {/* Pronouns */}
          <div className="group flex items-center space-x-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-muted-foreground/45">
              <FaMars className="size-5" />
            </div>
            <p className="font-mono text-[15px] tracking-tight">
              {data.pronouns}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hore
