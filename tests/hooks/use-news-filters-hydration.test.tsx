// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import { useNewsFilters } from "@/hooks/use-news-filters"

const addTerm = () => {}

function SearchField() {
  const { input } = useNewsFilters(addTerm)
  return <input aria-label="Busca" value={input} readOnly />
}

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  window.history.replaceState(null, "", "/")
})

it("renders the same initial search field before reading a shared URL", () => {
  vi.useFakeTimers()
  window.history.replaceState(null, "", "/?q=clima")
  // The initial render must match the server, even when the URL has a query.
  expect(renderToString(<SearchField />)).toContain('value=""')
  render(<SearchField />)
  expect(screen.getByRole("textbox", { name: "Busca" })).toHaveProperty("value", "clima")
  act(() => { vi.advanceTimersByTime(500) })
  expect(window.location.search).toBe("?q=clima")
})
