import type { Metadata } from "next"
import { Geist_Mono, Inter, Roboto } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { TooltipProvider } from "@/components/ui/tooltip"
import { data } from "@/lib/data"

const robotoHeading = Roboto({ subsets: ["latin"], variable: "--font-heading" })

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: `${data.name} | Web Developer & Graphic Designer`,
    template: `%s | ${data.name}`,
  },
  description: data.description,
  keywords: [
    data.name,
    "Web Developer",
    "Graphic Designer",
    "Authverse",
    "Next.js Portfolio",
    "Somalia Developer",
    "Tailwind CSS",
    "React Engineer",
  ],
  authors: [
    {
      name: data.name,
      url: `https://${data.website}`,
    },
  ],
  creator: data.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `https://${data.website}`,
    title: `${data.name} | Web Developer & Graphic Designer`,
    description: data.description,
    siteName: `${data.name} Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${data.name} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${data.name} | Web Developer & Graphic Designer`,
    description: data.description,
    images: ["/og-image.png"],
    creator: "@abdumahamoud",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  metadataBase: new URL(`https://${data.website}`),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        robotoHeading.variable
      )}
    >
      <body>
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
