"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Newspaper } from "lucide-react"
import { useNow } from "@/hooks/use-now"
import { relativeTime } from "@/lib/time"
import type { NewsItem } from "@/lib/news"

type TickerProps = {
  items: NewsItem[]
  isLive: boolean
}

export function Ticker({ items, isLive }: TickerProps) {
  const now = useNow()
  const [position, setPosition] = useState(0)
  const recent = isLive && now !== null
    ? items.filter((item) => now - Date.parse(item.publishedAt) < 2 * 60 * 60_000)
    : items
  const headlines = recent.length ? recent : items
  if (!headlines.length) return null

  const index = position % headlines.length
  const item = headlines[index]
  const move = (step: number) => {
    setPosition((current) => (current + step + headlines.length) % headlines.length)
  }
  const time = relativeTime(item.publishedAt, now, true)

  return (
    <section aria-label="Manchetes" className="border-b border-border bg-muted/50">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-2 md:px-8">
        <div className="flex shrink-0 items-center gap-2 text-xs font-bold text-primary">
          <Newspaper className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">{isLive ? "Ao vivo" : "Manchetes"}</span>
        </div>
        <div aria-live="polite" aria-atomic="true" className="min-w-0 flex-1">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="line-clamp-2 rounded-sm text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring sm:line-clamp-1"
          >
            {item.title}
          </a>
          {time && <span className="hidden text-xs text-muted-foreground md:inline">{time}</span>}
        </div>
        {headlines.length > 1 && (
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={() => move(-1)} aria-label="Manchete anterior" className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Próxima manchete" className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
