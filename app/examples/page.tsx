import type { Metadata } from "next"

import { ExamplesContent } from "./examples-content"

export const metadata: Metadata = {
  title: "예제",
  description: "shadcn/ui 컴포넌트 쇼케이스",
}

export default function ExamplesPage() {
  return <ExamplesContent />
}
