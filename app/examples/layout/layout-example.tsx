"use client"

import { cn } from "@/lib/utils"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

/* 색상 박스 공통 컴포넌트 */
function ColorBox({
  className,
  label,
}: {
  className?: string
  label?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-md bg-primary/20 p-3 text-xs font-medium text-primary",
        className
      )}
    >
      {label}
    </div>
  )
}

export function LayoutExample() {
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
            <BreadcrumbPage>레이아웃</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="mb-2 text-3xl font-bold">레이아웃</h1>
      <p className="mb-8 text-muted-foreground">
        CSS Grid, Flexbox, 반응형 브레이크포인트 패턴을 시각적으로 확인합니다.
      </p>

      <div className="space-y-10">
        {/* CSS Grid - 고정 컬럼 */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">CSS Grid — 고정 컬럼</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            <code className="rounded bg-muted px-1">grid-cols-N</code>으로 고정 컬럼 수를 지정합니다.
          </p>
          <div className="space-y-3">
            <div>
              <Badge variant="outline" className="mb-2">2 컬럼</Badge>
              <div className="grid grid-cols-2 gap-2">
                {[1, 2].map((n) => (
                  <ColorBox key={n} label={`col ${n}`} />
                ))}
              </div>
            </div>
            <div>
              <Badge variant="outline" className="mb-2">3 컬럼</Badge>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((n) => (
                  <ColorBox key={n} label={`col ${n}`} />
                ))}
              </div>
            </div>
            <div>
              <Badge variant="outline" className="mb-2">4 컬럼</Badge>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((n) => (
                  <ColorBox key={n} label={`col ${n}`} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* CSS Grid - auto-fill + minmax */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">CSS Grid — auto-fill + minmax</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            <code className="rounded bg-muted px-1">grid-cols-[repeat(auto-fill,minmax(120px,1fr))]</code>로
            뷰포트에 따라 자동으로 컬럼이 조절됩니다.
          </p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <ColorBox key={n} label={`item ${n}`} />
            ))}
          </div>
        </section>

        <Separator />

        {/* Flexbox */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Flexbox 패턴</h2>
          <div className="space-y-4">
            <div>
              <Badge variant="outline" className="mb-2">justify-between</Badge>
              <div className="flex justify-between rounded-md border p-3">
                {["Left", "Center", "Right"].map((label) => (
                  <ColorBox key={label} label={label} className="w-20" />
                ))}
              </div>
            </div>
            <div>
              <Badge variant="outline" className="mb-2">flex-wrap gap-2</Badge>
              <div className="flex flex-wrap gap-2 rounded-md border p-3">
                {["A", "B", "C", "D", "E", "F", "G", "H"].map((label) => (
                  <ColorBox key={label} label={label} className="w-16" />
                ))}
              </div>
            </div>
            <div>
              <Badge variant="outline" className="mb-2">align-items: center (수직 중앙)</Badge>
              <div className="flex items-center gap-3 rounded-md border p-3">
                <ColorBox label="작음" className="h-8 w-16" />
                <ColorBox label="보통" className="h-14 w-16" />
                <ColorBox label="큼" className="h-20 w-16" />
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* 반응형 브레이크포인트 시각화 */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">반응형 브레이크포인트</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            현재 뷰포트에 해당하는 브레이크포인트가 강조됩니다. 창 크기를 조절해보세요.
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Card className="block sm:hidden">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-sm font-bold text-primary">xs (기본)</CardTitle>
              </CardHeader>
              <CardContent className="pb-3 text-xs text-muted-foreground">{"< 640px"}</CardContent>
            </Card>
            <Card className="hidden sm:block md:hidden">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-sm font-bold text-primary">sm</CardTitle>
              </CardHeader>
              <CardContent className="pb-3 text-xs text-muted-foreground">≥ 640px</CardContent>
            </Card>
            <Card className="hidden md:block lg:hidden">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-sm font-bold text-primary">md</CardTitle>
              </CardHeader>
              <CardContent className="pb-3 text-xs text-muted-foreground">≥ 768px</CardContent>
            </Card>
            <Card className="hidden lg:block xl:hidden">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-sm font-bold text-primary">lg</CardTitle>
              </CardHeader>
              <CardContent className="pb-3 text-xs text-muted-foreground">≥ 1024px</CardContent>
            </Card>
            <Card className="hidden xl:block">
              <CardHeader className="pb-1 pt-3">
                <CardTitle className="text-sm font-bold text-primary">xl</CardTitle>
              </CardHeader>
              <CardContent className="pb-3 text-xs text-muted-foreground">≥ 1280px</CardContent>
            </Card>
          </div>
          {/* 모든 포인트 표시 바 */}
          <div className="mt-3 flex gap-2 text-xs">
            {[
              { label: "xs", color: "bg-slate-200 dark:bg-slate-700" },
              { label: "sm", color: "bg-blue-200 dark:bg-blue-900" },
              { label: "md", color: "bg-green-200 dark:bg-green-900" },
              { label: "lg", color: "bg-yellow-200 dark:bg-yellow-900" },
              { label: "xl", color: "bg-red-200 dark:bg-red-900" },
            ].map(({ label, color }) => (
              <span
                key={label}
                className={cn(
                  "rounded px-2 py-0.5 font-mono font-semibold",
                  color
                )}
              >
                {label}
              </span>
            ))}
          </div>
        </section>

        <Separator />

        {/* Aspect Ratio */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Aspect Ratio</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "1:1 (정사각형)", aspect: "aspect-square" },
              { label: "16:9 (와이드)", aspect: "aspect-video" },
              { label: "4:3", aspect: "aspect-[4/3]" },
            ].map(({ label, aspect }) => (
              <div key={label}>
                <p className="mb-1 text-sm text-muted-foreground">{label}</p>
                <div
                  className={cn(
                    "w-full overflow-hidden rounded-md bg-primary/20",
                    aspect
                  )}
                >
                  <div className="flex h-full items-center justify-center text-sm font-medium text-primary">
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* 중앙 정렬 패턴 */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">중앙 정렬 패턴</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Badge variant="outline" className="mb-2">flex center</Badge>
              <div className="flex h-28 items-center justify-center rounded-md border bg-muted/30">
                <div className="rounded bg-primary/20 px-4 py-2 text-sm font-medium text-primary">
                  flex items-center justify-center
                </div>
              </div>
            </div>
            <div>
              <Badge variant="outline" className="mb-2">grid place-items-center</Badge>
              <div className="grid h-28 place-items-center rounded-md border bg-muted/30">
                <div className="rounded bg-primary/20 px-4 py-2 text-sm font-medium text-primary">
                  grid place-items-center
                </div>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* Stack 레이아웃 */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Stack 레이아웃</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <Badge variant="outline" className="mb-2">수직 Stack (flex-col)</Badge>
              <div className="flex flex-col gap-2 rounded-md border p-3">
                {["항목 1", "항목 2", "항목 3"].map((label) => (
                  <ColorBox key={label} label={label} />
                ))}
              </div>
            </div>
            <div>
              <Badge variant="outline" className="mb-2">수평 Stack (flex-row)</Badge>
              <div className="flex flex-row gap-2 rounded-md border p-3">
                {["A", "B", "C"].map((label) => (
                  <ColorBox key={label} label={label} className="flex-1" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
