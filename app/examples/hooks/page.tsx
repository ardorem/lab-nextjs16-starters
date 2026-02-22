import type { Metadata } from "next"

import { HooksExample } from "./hooks-example"

export const metadata: Metadata = {
  title: "Hooks 예제",
  description: "usehooks-ts 훅 모음 — useLocalStorage, useMediaQuery, useDebounce 등",
}

export default function HooksExamplePage() {
  return <HooksExample />
}
