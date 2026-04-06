import { data } from "@/lib/data"
import { FaEnvelope } from "react-icons/fa6"

const Footer = () => {
  return (
    <footer className="mt-20 w-full border-t border-muted-foreground/20 px-5 pt-4 pb-8 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center space-y-4 pt-4 text-sm text-muted-foreground md:flex-row md:space-y-0 md:space-x-6">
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
