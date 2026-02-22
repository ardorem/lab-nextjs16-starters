"use client"

import Link from "next/link"
import {
  Info,
  AlertTriangle,
  CheckCircle,
  Bell,
  Layout,
  Puzzle,
  Layers,
  Server,
  Zap,
  FileText,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

/* 예제 허브 카드 데이터 */
const exampleCards = [
  {
    title: "컴포넌트 쇼케이스",
    description: "Dialog, Toast, Tooltip 등 shadcn/ui 컴포넌트 모음",
    href: "#components",
    icon: Puzzle,
    badges: ["shadcn/ui", "Radix UI"],
  },
  {
    title: "폼 예제",
    description: "react-hook-form + zod 유효성 검증 통합 예제",
    href: "/examples/form",
    icon: FileText,
    badges: ["react-hook-form", "zod"],
  },
  {
    title: "레이아웃",
    description: "CSS Grid, Flexbox, 반응형 브레이크포인트 시각화",
    href: "/examples/layout",
    icon: Layout,
    badges: ["Grid", "Flexbox", "반응형"],
  },
  {
    title: "Hooks",
    description: "usehooks-ts 훅 모음 — localStorage, 디바운스, 미디어쿼리",
    href: "/examples/hooks",
    icon: Layers,
    badges: ["usehooks-ts", "React Hooks"],
  },
  {
    title: "데이터 페칭",
    description: "Server Components + Native Fetch, 클라이언트 사이드 페칭",
    href: "/examples/data-fetching",
    icon: Server,
    badges: ["Server Component", "fetch"],
  },
  {
    title: "최적화",
    description: "next/image, Dynamic Import, Suspense 경계 예제",
    href: "/examples/optimization",
    icon: Zap,
    badges: ["next/image", "Dynamic Import"],
  },
]

export function ExamplesContent() {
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
            <BreadcrumbPage>예제</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="mb-2 text-3xl font-bold">예제 허브</h1>
      <p className="mb-8 text-muted-foreground">
        Next.js 스타터킷의 다양한 기능과 패턴을 탐색해보세요.
      </p>

      {/* 예제 허브 카드 그리드 */}
      <section className="mb-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exampleCards.map((card) => {
            const Icon = card.icon
            return (
              <Link key={card.href} href={card.href}>
                <Card className="h-full transition-colors hover:bg-accent/50">
                  <CardHeader className="pb-3">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">{card.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {card.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1">
                      {card.badges.map((badge) => (
                        <Badge key={badge} variant="secondary" className="text-xs">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      <Separator className="mb-10" />

      <h2 id="components" className="mb-2 text-2xl font-bold">컴포넌트 쇼케이스</h2>
      <p className="mb-8 text-muted-foreground">
        shadcn/ui 기반 Tier 2 컴포넌트들의 사용 예시입니다.
      </p>

      <div className="space-y-10">
        {/* Tabs */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Tabs</h2>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">개요</TabsTrigger>
              <TabsTrigger value="features">기능</TabsTrigger>
              <TabsTrigger value="settings">설정</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>프로젝트 개요</CardTitle>
                  <CardDescription>
                    Next.js 모던 웹 스타터킷의 전체적인 개요입니다.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    이 스타터킷은 프로덕션 레디 웹 앱을 빠르게 구축할 수 있도록 설계되었습니다.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="features" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>주요 기능</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  <Badge>다크 모드</Badge>
                  <Badge variant="secondary">반응형</Badge>
                  <Badge variant="outline">접근성</Badge>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="settings" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>설정</CardTitle>
                  <CardDescription>
                    프로젝트 설정을 관리합니다.
                  </CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator />

        {/* Dialog & Alert Dialog */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Dialog & Alert Dialog</h2>
          <div className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Dialog 열기</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog 제목</DialogTitle>
                  <DialogDescription>
                    Dialog는 사용자에게 추가 정보를 보여주거나 입력을 받을 때 사용합니다.
                  </DialogDescription>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">
                  Dialog 안에 폼이나 다른 컴포넌트를 배치할 수 있습니다.
                </p>
              </DialogContent>
            </Dialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">삭제 확인</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
                  <AlertDialogDescription>
                    이 작업은 되돌릴 수 없습니다. 데이터가 영구적으로 삭제됩니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction>삭제</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </section>

        <Separator />

        {/* Alert */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Alert</h2>
          <div className="space-y-3">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>안내</AlertTitle>
              <AlertDescription>
                일반적인 정보를 전달하는 알림입니다.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>경고</AlertTitle>
              <AlertDescription>
                주의가 필요한 경고 메시지입니다.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        <Separator />

        {/* Toast */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Toast (Sonner)</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => toast("기본 알림 메시지입니다.")}
            >
              <Bell className="mr-2 h-4 w-4" />
              기본 Toast
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.success("성공적으로 저장되었습니다!")}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              성공 Toast
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.error("오류가 발생했습니다.")}
            >
              <AlertTriangle className="mr-2 h-4 w-4" />
              에러 Toast
            </Button>
          </div>
        </section>

        <Separator />

        {/* Tooltip & Popover */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Tooltip & Popover</h2>
          <div className="flex flex-wrap gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Tooltip 호버</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>간단한 도움말 텍스트입니다.</p>
              </TooltipContent>
            </Tooltip>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Popover 클릭</Button>
              </PopoverTrigger>
              <PopoverContent className="w-64">
                <div className="space-y-2">
                  <h4 className="font-medium">Popover 제목</h4>
                  <p className="text-sm text-muted-foreground">
                    Popover는 클릭 시 더 많은 콘텐츠를 보여줍니다.
                  </p>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </section>

        <Separator />

        {/* Skeleton */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">Skeleton 로딩</h2>
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="h-3 w-3/5" />
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* 다른 예제 링크 */}
        <section className="text-center">
          <p className="mb-3 text-muted-foreground">
            더 많은 예제를 살펴보세요.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline">
              <Link href="/examples/form">폼 예제</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/examples/layout">레이아웃</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/examples/hooks">Hooks</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/examples/data-fetching">데이터 페칭</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/examples/optimization">최적화</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
