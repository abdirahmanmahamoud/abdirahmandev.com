import { data } from "@/lib/data"
import { FaEnvelope } from "react-icons/fa6"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"

const Footer = () => {
  return (
    <footer className="mt-20 w-full border-t border-muted-foreground/20 px-5 pt-12 pb-8 lg:px-24">
      <div className="mx-auto max-w-7xl">
        {/* Social Links Section */}
        <div className="mb-8 flex flex-col items-center space-y-4">
          <p className="text-base font-medium">Follow me</p>
          <div className="flex items-center space-x-2">
            {data.socials.map((social) => (
              <Tooltip key={social.name}>
                <TooltipTrigger asChild>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-muted-foreground/20 transition-all duration-300 hover:scale-110 hover:border-muted-foreground/50 hover:bg-muted"
                  >
                    <social.icon className="size-5 text-muted-foreground" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{social.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>

        {/* Bottom Bar — Minimalist Line One */}
        <div className="flex flex-col items-center justify-center space-y-4 border-t border-muted-foreground/10 pt-8 text-sm text-muted-foreground md:flex-row md:space-y-0 md:space-x-6">
          <p className="font-sans">
            © {new Date().getFullYear()} {data.name}. Built with Precision.
          </p>

          <span className="hidden h-4 w-px bg-muted-foreground/20 md:block" />

          <div className="flex items-center space-x-2 font-mono">
            <FaEnvelope className="size-4" />
            <a
              href={`mailto:${data.email}`}
              className="transition-colors hover:text-foreground"
            >
              {data.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
