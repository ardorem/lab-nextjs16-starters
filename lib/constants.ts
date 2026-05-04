interface SiteConfig {
  name: string
  description: string
  url: string
  github: string
}

interface NavItem {
  label: string
  href: string
}

export const siteConfig: SiteConfig = {
  name: "Next.js Starter",
  description: "프로덕션 레디 Next.js 모던 웹 스타터킷",
  url: "https://example.com",
  github: "https://github.com/ardorem/lab-nextjs16-starters",
}

export const navItems: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "예제", href: "/examples" },
]
