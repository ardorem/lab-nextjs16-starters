import type { Metadata } from "next"

import { FormExample } from "./form-example"

export const metadata: Metadata = {
  title: "폼 예제",
  description: "react-hook-form + zod + shadcn/ui 폼 통합 예제",
}

export default function FormExamplePage() {
  return <FormExample />
}
