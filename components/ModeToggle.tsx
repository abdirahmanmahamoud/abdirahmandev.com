"use client"

import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const ModeToggle = () => {
  const { theme, setTheme } = useTheme()
  return (
    <div className="flex w-full items-center justify-end pt-5 pr-10">
      <Button
        variant="outline"
        size="icon"
        className="cursor-pointer border shadow-sm"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        <Sun className="h-[1.6rem] w-[1.6rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute h-[1.6rem] w-[1.6rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </div>
  )
}

export default ModeToggle
