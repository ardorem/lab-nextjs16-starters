"use client"

import { useState, useCallback } from "react"
import { AlertTriangle, Loader2, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

type FetchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: Post[] }
  | { status: "error"; message: string }

export function DataFetchingClient() {
  const [state, setState] = useState<FetchState>({ status: "idle" })

  const fetchPosts = useCallback(async () => {
    setState({ status: "loading" })
    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5&_start=5"
      )
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: Post[] = await res.json()
      setState({ status: "success", data })
    } catch (err) {
      setState({
        status: "error",
        message: err instanceof Error ? err.message : "알 수 없는 오류",
      })
    }
  }, [])

  /* 초기 상태 */
  if (state.status === "idle") {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          버튼을 클릭하면 JSONPlaceholder API에서 게시물을 불러옵니다.
        </p>
        <Button onClick={fetchPosts}>
          <RefreshCw className="mr-2 h-4 w-4" />
          데이터 불러오기
        </Button>
      </div>
    )
  }

  /* 로딩 중 */
  if (state.status === "loading") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          데이터를 불러오는 중...
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-start gap-3 rounded-md border p-4">
            <Skeleton className="h-6 w-6 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  /* 에러 */
  if (state.status === "error") {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>오류 발생</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
        <Button variant="outline" onClick={fetchPosts}>
          <RefreshCw className="mr-2 h-4 w-4" />
          다시 시도
        </Button>
      </div>
    )
  }

  /* 성공 */
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Badge variant="secondary">{state.data.length}개 게시물</Badge>
        <Button variant="outline" size="sm" onClick={fetchPosts}>
          <RefreshCw className="mr-2 h-3 w-3" />
          새로고침
        </Button>
      </div>
      <ul className="space-y-3">
        {state.data.map((post) => (
          <li key={post.id} className="rounded-md border p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold">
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
    </div>
  )
}
