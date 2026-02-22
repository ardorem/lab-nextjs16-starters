import Link from "next/link"
import {
  Layers,
  Palette,
  Shield,
  Smartphone,
  Zap,
  Code2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { siteConfig } from "@/lib/constants"

const features = [
  {
    icon: Zap,
    title: "Next.js 16",
    description: "App Router, Server Components, 스트리밍 SSR",
  },
  {
    icon: Shield,
    title: "TypeScript",
    description: "엄격한 타입 안전성과 자동 완성",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "유틸리티 퍼스트 CSS, 다크 모드 지원",
  },
  {
    icon: Layers,
    title: "shadcn/ui",
    description: "접근성 기반 고품질 UI 컴포넌트",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description: "모바일 퍼스트, 모든 디바이스 대응",
  },
  {
    icon: Code2,
    title: "폼 검증",
    description: "react-hook-form + zod 스키마 검증",
  },
]

const techStack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "shadcn/ui",
  "Lucide Icons",
  "next-themes",
  "react-hook-form",
  "Zod",
  "Sonner",
]

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-5xl px-4">
      {/* 히어로 섹션 */}
      <section className="flex flex-col items-center gap-6 py-20 text-center md:py-28">
        <Badge variant="secondary" className="text-sm">
          프로덕션 레디 스타터킷
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          모던 웹 개발을
          <br />
          <span className="text-muted-foreground">빠르게 시작하세요</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {siteConfig.description}. Next.js 16, TypeScript, Tailwind CSS v4,
          shadcn/ui로 구성된 완전한 개발 환경을 제공합니다.
        </p>
        <div className="flex gap-3">
          <Button asChild size="lg">
            <Link href="/examples">시작하기</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </Button>
        </div>
      </section>

      {/* 기능 카드 섹션 */}
      <section className="py-12">
        <h2 className="mb-8 text-center text-2xl font-bold">주요 기능</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="mb-2 h-8 w-8 text-muted-foreground" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* 기술 스택 배지 섹션 */}
      <section className="flex flex-col items-center gap-4 py-12">
        <h2 className="text-2xl font-bold">기술 스택</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {techStack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </section>
    </div>
  )
}
