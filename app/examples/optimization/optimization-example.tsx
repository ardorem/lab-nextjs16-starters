"use client"

import { Suspense, useState } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { Loader2 } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"

/* Dynamic Import: 무거운 컴포넌트를 지연 로딩 */
const HeavyChart = dynamic(
  () => import("./heavy-chart").then((mod) => mod.HeavyChart),
  {
    loading: () => (
      <div className="flex h-32 items-center justify-center gap-2 rounded-md border bg-muted/30">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        <span className="text-sm text-muted-foreground">차트 로딩 중...</span>
      </div>
    ),
    ssr: false, // 서버 사이드 렌더링 비활성화
  }
)

/* 코드 스니펫 표시 컴포넌트 */
function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-md bg-muted p-4 text-xs leading-relaxed">
      <code>{code}</code>
    </pre>
  )
}

export function OptimizationExample() {
  const [showChart, setShowChart] = useState(false)

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">홈</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/examples">예제</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>최적화</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="mb-2 text-3xl font-bold">최적화</h1>
      <p className="mb-8 text-muted-foreground">
        Next.js에서 사용하는 주요 성능 최적화 패턴을 소개합니다.
      </p>

      <div className="space-y-10">
        {/* next/image */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">next/image</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            자동 WebP 변환, 지연 로딩, 레이아웃 시프트 방지를 제공합니다.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">width / height 지정</CardTitle>
                <CardDescription className="text-xs">
                  고정 크기 이미지. CLS(레이아웃 시프트) 없음
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative mb-3 flex items-center justify-center overflow-hidden rounded-md bg-muted">
                  <Image
                    src="https://picsum.photos/seed/next1/400/225"
                    alt="샘플 이미지"
                    width={400}
                    height={225}
                    className="rounded-md"
                  />
                </div>
                <CodeBlock
                  code={`<Image
  src="/image.jpg"
  alt="설명"
  width={400}
  height={225}
/>`}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">priority (LCP 이미지)</CardTitle>
                <CardDescription className="text-xs">
                  뷰포트 내 첫 번째 이미지에 priority를 추가해 LCP를 개선합니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative mb-3 overflow-hidden rounded-md bg-muted">
                  <Image
                    src="https://picsum.photos/seed/next2/400/225"
                    alt="우선순위 이미지"
                    width={400}
                    height={225}
                    priority
                    className="rounded-md"
                  />
                </div>
                <CodeBlock
                  code={`<Image
  src="/hero.jpg"
  alt="히어로"
  width={800}
  height={450}
  priority  {/* 사전 로딩 */}
/>`}
                />
              </CardContent>
            </Card>
          </div>

          {/* fill 모드 */}
          <Card className="mt-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">fill 모드 (부모 컨테이너 채우기)</CardTitle>
              <CardDescription className="text-xs">
                부모에 <code>position: relative</code>와 크기를 지정해야 합니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mb-3 h-40 overflow-hidden rounded-md bg-muted">
                <Image
                  src="https://picsum.photos/seed/next3/800/400"
                  alt="fill 이미지"
                  fill
                  className="object-cover"
                />
              </div>
              <CodeBlock
                code={`<div className="relative h-40">
  <Image
    src="/banner.jpg"
    alt="배너"
    fill
    className="object-cover"
  />
</div>`}
              />
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* Dynamic Import */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">Dynamic Import (next/dynamic)</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            무거운 컴포넌트를 코드 스플리팅해 초기 번들 크기를 줄입니다.
            버튼 클릭 시에만 차트 컴포넌트가 로드됩니다.
          </p>

          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <CodeBlock
                  code={`const HeavyChart = dynamic(
  () => import('./heavy-chart'),
  {
    loading: () => <Spinner />,
    ssr: false,
  }
)`}
                />

                {!showChart ? (
                  <Button onClick={() => setShowChart(true)}>
                    차트 동적 로드
                  </Button>
                ) : (
                  <Suspense
                    fallback={
                      <div className="flex h-32 items-center justify-center">
                        <Loader2 className="h-5 w-5 animate-spin" />
                      </div>
                    }
                  >
                    <HeavyChart />
                  </Suspense>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* Suspense 경계 */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">Suspense 경계</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            비동기 데이터를 기다리는 동안 fallback UI를 표시합니다.
          </p>
          <Card>
            <CardContent className="pt-6">
              <CodeBlock
                code={`// app/dashboard/page.tsx (서버 컴포넌트)
import { Suspense } from 'react'
import { PostList } from './post-list'
import { PostSkeleton } from './post-skeleton'

export default function Page() {
  return (
    <Suspense fallback={<PostSkeleton />}>
      <PostList />  {/* async 서버 컴포넌트 */}
    </Suspense>
  )
}`}
              />
              <div className="mt-4">
                <p className="mb-2 text-sm text-muted-foreground">Skeleton 로딩 UI 예시:</p>
                <div className="rounded-md border p-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* 환경변수 */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">환경변수 패턴</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            클라이언트에서 접근하려면 <code className="rounded bg-muted px-1">NEXT_PUBLIC_</code> 접두사가 필요합니다.
          </p>
          <Card>
            <CardContent className="pt-6 space-y-3">
              <CodeBlock
                code={`# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com  # 클라이언트 노출 가능
DATABASE_URL=postgres://...                   # 서버 전용 (노출 금지)`}
              />
              <CodeBlock
                code={`// 클라이언트 컴포넌트에서
const apiUrl = process.env.NEXT_PUBLIC_API_URL

// 서버 컴포넌트에서만 접근 가능
const dbUrl = process.env.DATABASE_URL`}
              />
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* 메타데이터 API */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">메타데이터 API</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            SEO 최적화를 위한 메타데이터를 서버 컴포넌트에서 정적/동적으로 생성합니다.
          </p>
          <div className="space-y-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  정적 메타데이터
                  <Badge variant="outline" className="text-xs">export const metadata</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock
                  code={`// app/about/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '소개',
  description: '우리 서비스를 소개합니다',
  openGraph: {
    title: '소개 | Next.js 스타터',
    images: ['/og-image.png'],
  },
}`}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  동적 메타데이터
                  <Badge variant="outline" className="text-xs">generateMetadata</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock
                  code={`// app/posts/[id]/page.tsx
import type { Metadata } from 'next'

export async function generateMetadata(
  { params }: { params: { id: string } }
): Promise<Metadata> {
  const post = await fetch(\`/api/posts/\${params.id}\`)
    .then(r => r.json())

  return {
    title: post.title,
    description: post.excerpt,
  }
}`}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* 파일 컨벤션 */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">특수 파일 컨벤션</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Next.js App Router의 예약된 파일 이름으로 로딩/에러 상태를 자동 처리합니다.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                file: "loading.tsx",
                desc: "라우트 세그먼트 로딩 시 자동으로 표시되는 UI",
                badge: "Suspense 내장",
                code: `// app/dashboard/loading.tsx
export default function Loading() {
  return <DashboardSkeleton />
}`,
              },
              {
                file: "error.tsx",
                desc: "렌더링 오류 발생 시 표시되는 Error Boundary",
                badge: "'use client' 필수",
                code: `// app/dashboard/error.tsx
'use client'
export default function Error({
  error, reset
}: {
  error: Error
  reset: () => void
}) {
  return <button onClick={reset}>재시도</button>
}`,
              },
              {
                file: "not-found.tsx",
                desc: "notFound() 호출 또는 404 응답 시 표시",
                badge: "404 처리",
                code: `// app/not-found.tsx
export default function NotFound() {
  return <h2>페이지를 찾을 수 없습니다</h2>
}`,
              },
              {
                file: "layout.tsx",
                desc: "세그먼트와 자식 간 공유 UI. 리렌더 없이 유지됨",
                badge: "상태 유지",
                code: `// app/dashboard/layout.tsx
export default function Layout({
  children
}: {
  children: React.ReactNode
}) {
  return <div>{children}</div>
}`,
              },
            ].map(({ file, desc, badge, code }) => (
              <Card key={file}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <code className="font-mono">{file}</code>
                    <Badge variant="secondary" className="text-xs">{badge}</Badge>
                  </CardTitle>
                  <CardDescription className="text-xs">{desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <CodeBlock code={code} />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
