// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render } from "@testing-library/react"
import { NewsImage } from "@/components/ui/news-image"

afterEach(cleanup)

describe("NewsImage", () => {
  it("renders a same-origin image path", () => {
    const src = "/api/img-proxy?url=https%3A%2F%2Fexample.com%2Ffoto.jpg&sig=abc"
    const { container } = render(<NewsImage src={src} alt="Foto" />)
    expect(container.querySelector("img")?.getAttribute("src")).toBe(src)
  })

  it.each([
    "https://example.com/foto.jpg",
    "//example.com/foto.jpg",
    "/\\example.com/foto.jpg",
    "data:image/svg+xml,<svg/>",
    "javascript:alert(1)",
    "",
  ])("does not render an image for rejected source %j", (src) => {
    const { container } = render(<NewsImage src={src} alt="Foto" />)
    expect(container.querySelector("img")).toBeNull()
  })
})
