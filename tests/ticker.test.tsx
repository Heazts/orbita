// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import { Ticker } from "@/components/ticker"
import type { NewsItem } from "@/lib/news"

const items: NewsItem[] = ["Primeira", "Segunda"].map((title, index) => ({
  id: String(index), title, description: "", url: `https://example.com/${index}`,
  image: null, source: "Fonte de teste", category: "Mundo", publishedAt: "2026-01-01T12:00:00Z",
}))

afterEach(cleanup)

it("navigates headlines in both directions and wraps around", () => {
  render(<Ticker items={items} isLive={false} />)
  expect(screen.getByRole("link", { name: "Primeira" })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Próxima manchete" }))
  expect(screen.getByRole("link", { name: "Segunda" })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Próxima manchete" }))
  expect(screen.getByRole("link", { name: "Primeira" })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Manchete anterior" }))
  expect(screen.getByRole("link", { name: "Segunda" })).toBeTruthy()
})

it("omits navigation when only one headline is available", () => {
  render(<Ticker items={items.slice(0, 1)} isLive={false} />)
  expect(screen.queryByRole("button")).toBeNull()
})
