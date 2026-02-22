"use client"

/* Dynamic Import 데모용 컴포넌트 */
export function HeavyChart() {
  const bars = [65, 80, 45, 90, 55, 70, 85]
  const max = Math.max(...bars)

  return (
    <div className="rounded-md border bg-card p-4">
      <p className="mb-3 text-sm font-medium">동적 로드된 차트 컴포넌트</p>
      <div className="flex h-32 items-end gap-2">
        {bars.map((value, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-sm bg-primary/70 transition-all duration-500"
            style={{ height: `${(value / max) * 100}%` }}
            title={`${value}`}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        {["월", "화", "수", "목", "금", "토", "일"].map((day) => (
          <span key={day} className="flex-1 text-center">{day}</span>
        ))}
      </div>
    </div>
  )
}
