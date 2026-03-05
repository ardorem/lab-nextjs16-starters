"use client"

import { useState } from "react"
import {
  useLocalStorage,
  useMediaQuery,
  useDebounceValue,
  useToggle,
  useCounter,
  useCopyToClipboard,
} from "usehooks-ts"
import { Check, Copy, Minus, Plus, RefreshCw } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"

export function HooksExample() {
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
            <BreadcrumbPage>Hooks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="mb-2 text-3xl font-bold">Hooks 예제</h1>
      <p className="mb-8 text-muted-foreground">
        <Badge variant="secondary">usehooks-ts</Badge>의 유용한 훅들을 인터랙티브하게 확인합니다.
      </p>

      <div className="space-y-8">
        <LocalStorageDemo />
        <Separator />
        <MediaQueryDemo />
        <Separator />
        <DebounceDemo />
        <Separator />
        <ToggleDemo />
        <Separator />
        <CounterDemo />
        <Separator />
        <CopyToClipboardDemo />
      </div>
    </div>
  )
}

/* useLocalStorage: 새로고침 후에도 유지되는 카운터 */
function LocalStorageDemo() {
  const [count, setCount] = useLocalStorage("hooks-demo-counter", 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          useLocalStorage
          <Badge variant="outline" className="font-mono text-xs">usehooks-ts</Badge>
        </CardTitle>
        <CardDescription>
          localStorage에 값을 저장합니다. 페이지를 새로고침해도 값이 유지됩니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <span className="text-4xl font-bold tabular-nums">{count}</span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCount((c) => c - 1)}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCount((c) => c + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCount(0)}
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          키: <code className="rounded bg-muted px-1">hooks-demo-counter</code> — 브라우저 DevTools &gt; Application &gt; Local Storage에서 확인 가능
        </p>
      </CardContent>
    </Card>
  )
}

/* useMediaQuery: 현재 화면 크기 감지 */
function MediaQueryDemo() {
  const isSm = useMediaQuery("(min-width: 640px)")
  const isMd = useMediaQuery("(min-width: 768px)")
  const isLg = useMediaQuery("(min-width: 1024px)")
  const isXl = useMediaQuery("(min-width: 1280px)")
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)")

  const currentBreakpoint = isXl ? "xl" : isLg ? "lg" : isMd ? "md" : isSm ? "sm" : "xs"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          useMediaQuery
          <Badge variant="outline" className="font-mono text-xs">usehooks-ts</Badge>
        </CardTitle>
        <CardDescription>
          CSS 미디어쿼리를 React에서 사용합니다. 창 크기를 조절해보세요.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">현재 브레이크포인트:</span>
            <Badge className="font-mono">{currentBreakpoint}</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "xs (기본)", active: !isSm },
              { label: "sm ≥640px", active: isSm },
              { label: "md ≥768px", active: isMd },
              { label: "lg ≥1024px", active: isLg },
              { label: "xl ≥1280px", active: isXl },
            ].map(({ label, active }) => (
              <Badge
                key={label}
                variant={active ? "default" : "outline"}
                className="font-mono"
              >
                {active ? "✓ " : ""}{label}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            시스템 다크모드:{" "}
            <Badge variant="secondary">{prefersDark ? "활성" : "비활성"}</Badge>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

/* useDebounceValue: 검색 인풋 디바운스 */
function DebounceDemo() {
  const [inputValue, setInputValue] = useState("")
  const [debouncedValue] = useDebounceValue(inputValue, 500)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          useDebounceValue
          <Badge variant="outline" className="font-mono text-xs">usehooks-ts</Badge>
        </CardTitle>
        <CardDescription>
          입력 후 500ms 동안 값 변화가 없을 때 디바운스된 값이 업데이트됩니다.
          검색 API 호출 최적화에 활용합니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <Input
            placeholder="검색어를 입력하세요..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-md border p-3">
              <p className="text-muted-foreground">즉시 값 (inputValue)</p>
              <p className="mt-1 font-mono font-medium">
                {inputValue || <span className="text-muted-foreground">비어있음</span>}
              </p>
            </div>
            <div className="rounded-md border p-3">
              <p className="text-muted-foreground">디바운스 값 (500ms 후)</p>
              <p className="mt-1 font-mono font-medium">
                {debouncedValue || <span className="text-muted-foreground">비어있음</span>}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/* useToggle: 간단한 토글 */
function ToggleDemo() {
  const [isOn, toggle] = useToggle(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          useToggle
          <Badge variant="outline" className="font-mono text-xs">usehooks-ts</Badge>
        </CardTitle>
        <CardDescription>
          boolean 상태를 간편하게 토글합니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div
            className={`relative h-7 w-12 cursor-pointer rounded-full transition-colors duration-200 ${
              isOn ? "bg-primary" : "bg-muted"
            }`}
            role="switch"
            aria-checked={isOn}
            tabIndex={0}
            onClick={toggle}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                toggle()
              }
            }}
          >
            <span
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                isOn ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </div>
          <span className="text-sm font-medium">
            상태: <Badge variant={isOn ? "default" : "secondary"}>{isOn ? "ON" : "OFF"}</Badge>
          </span>
          <Button variant="outline" size="sm" onClick={toggle}>
            토글
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

/* useCounter: min/max 제한 카운터 */
const MIN_COUNT = -5
const MAX_COUNT = 10

function CounterDemo() {
  const { count, increment, decrement, reset } = useCounter(0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          useCounter
          <Badge variant="outline" className="font-mono text-xs">usehooks-ts</Badge>
        </CardTitle>
        <CardDescription>
          min/max 제한이 있는 카운터입니다. 범위: {MIN_COUNT} ~ {MAX_COUNT}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <span className="w-12 text-center text-4xl font-bold tabular-nums">
            {count}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={decrement}
              disabled={count <= MIN_COUNT}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={increment}
              disabled={count >= MAX_COUNT}
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={reset}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="mt-3 flex gap-2 text-xs text-muted-foreground">
          <span>최소: {MIN_COUNT}</span>
          <span>|</span>
          <span>최대: {MAX_COUNT}</span>
        </div>
      </CardContent>
    </Card>
  )
}

/* useCopyToClipboard: 클립보드 복사 */
function CopyToClipboardDemo() {
  const [copiedText, copyToClipboard] = useCopyToClipboard()
  const sampleText = "npx create-next-app@latest --typescript"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          useCopyToClipboard
          <Badge variant="outline" className="font-mono text-xs">usehooks-ts</Badge>
        </CardTitle>
        <CardDescription>
          클립보드에 텍스트를 복사합니다. 복사 후 상태가 변경됩니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
          <code className="flex-1 rounded-md border bg-muted px-3 py-2 text-sm">
            {sampleText}
          </code>
          <Button
            variant="outline"
            size="icon"
            onClick={() => copyToClipboard(sampleText)}
          >
            {copiedText === sampleText ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
        {copiedText && (
          <p className="mt-2 text-sm text-muted-foreground">
            복사됨:{" "}
            <code className="rounded bg-muted px-1 text-xs">{copiedText}</code>
          </p>
        )}
      </CardContent>
    </Card>
  )
}
