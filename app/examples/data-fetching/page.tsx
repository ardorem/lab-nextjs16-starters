import type { Metadata } from "next"
import { Suspense } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { DataFetchingClient } from "./data-fetching-content"

export const metadata: Metadata = {
  title: "데이터 페칭 예제",
  description: "Server Components + Native Fetch, 클라이언트 사이드 페칭 예제",
}

/* JSONPlaceholder 게시물 타입 */
interface Post {
  id: number
  title: string
  body: string
  userId: number
}

/* 서버 컴포넌트: 실제 fetch 수행 */
async function ServerPostList() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
    { next: { revalidate: 60 } } // 60초마다 재검증
  )

  if (!res.ok) {
    throw new Error("게시물을 불러오는데 실패했습니다.")
  }

  const posts: Post[] = await res.json()

  return (
    <ul className="space-y-3">
      {posts.map((post) => (
        <li key={post.id} className="rounded-md border p-4">
          <div className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {post.id}
            </span>
            <div>
              <p className="font-medium capitalize">{post.title}</p>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {post.body}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

/* 서버 컴포넌트 로딩 스켈레톤 */
function ServerPostSkeleton() {
  return (
    <ul className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="rounded-md border p-4">
          <div className="flex items-start gap-3">
            <Skeleton className="h-6 w-6 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function DataFetchingPage() {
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
            <BreadcrumbPage>데이터 페칭</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="mb-2 text-3xl font-bold">데이터 페칭</h1>
      <p className="mb-8 text-muted-foreground">
        Server Components의 네이티브 fetch와 클라이언트 사이드 페칭 두 가지 방식을 비교합니다.
      </p>

      <div className="space-y-10">
        {/* 서버 컴포넌트 fetch */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">Server Component + fetch()</h2>
          <p className="mb-1 text-sm text-muted-foreground">
            서버에서 직접 fetch합니다. 클라이언트에 JS 번들이 전송되지 않으며,
            <code className="mx-1 rounded bg-muted px-1">next: &#123; revalidate: 60 &#125;</code>으로
            ISR(증분 정적 재생성)을 적용했습니다.
          </p>
          <div className="mb-4 rounded-md bg-muted p-3 font-mono text-xs">
            {`const res = await fetch(url, { next: { revalidate: 60 } })`}
          </div>

          {/* Suspense로 서버 컴포넌트 스트리밍 */}
          <Suspense fallback={<ServerPostSkeleton />}>
            <ServerPostList />
          </Suspense>
        </section>

        <Separator />

        {/* 클라이언트 사이드 fetch */}
        <section>
          <h2 className="mb-1 text-xl font-semibold">클라이언트 사이드 fetch</h2>
          <p className="mb-1 text-sm text-muted-foreground">
            <code className="rounded bg-muted px-1">useState</code> +{" "}
            <code className="rounded bg-muted px-1">useEffect</code>로 클라이언트에서 페칭합니다.
            로딩 스피너, 에러 상태, 재시도 버튼을 포함합니다.
          </p>
          <div className="mb-4 rounded-md bg-muted p-3 font-mono text-xs">
            {`useEffect(() => { fetch(url).then(r => r.json()).then(setData) }, [])`}
          </div>

          <Card>
            <CardHeader className="pb-2" />
            <CardContent>
              <DataFetchingClient />
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
