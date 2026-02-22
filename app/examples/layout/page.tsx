import type { Metadata } from "next"

import { LayoutExample } from "./layout-example"

export const metadata: Metadata = {
  title: "레이아웃 예제",
  description: "CSS Grid, Flexbox, 반응형 브레이크포인트 시각화 예제",
}

export default function LayoutExamplePage() {
  return <LayoutExample />
}
