import type { Metadata } from "next"

import { OptimizationExample } from "./optimization-example"

export const metadata: Metadata = {
  title: "최적화 예제",
  description: "next/image, Dynamic Import, Suspense, 메타데이터 API 패턴 예제",
}

export default function OptimizationPage() {
  return <OptimizationExample />
}
