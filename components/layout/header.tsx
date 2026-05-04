import Link from "next/link"

import { siteConfig } from "@/lib/constants"
import { ThemeToggle } from "@/components/theme-toggle"
import { MobileNav } from "@/components/layout/mobile-nav"
import { DesktopNav } from "@/components/layout/desktop-nav"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-14 max-w-5xl items-center px-4">
        {/* 좌: 모바일 메뉴 + 로고 */}
        <div className="flex items-center gap-2">
          <MobileNav />
          <Link href="/" className="font-bold">
            {siteConfig.name}
          </Link>
        </div>

        {/* 중앙: 데스크톱 네비게이션 */}
        <DesktopNav />

        {/* 우: 테마 토글 */}
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
