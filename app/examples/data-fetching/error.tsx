"use client"

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <div className="flex flex-col items-center gap-6 text-center">
        <Alert variant="destructive" className="max-w-md text-left">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>데이터를 불러오지 못했습니다</AlertTitle>
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
        <Button onClick={reset}>다시 시도</Button>
      </div>
    </div>
  )
}
