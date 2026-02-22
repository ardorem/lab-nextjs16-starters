import Link from "next/link"
import { siteConfig } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 py-6 text-sm text-muted-foreground md:flex-row md:justify-between">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <Link
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-foreground"
        >
          GitHub
        </Link>
      </div>
    </footer>
  )
}
