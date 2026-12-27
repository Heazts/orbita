import { NEWS_CATEGORIES, type NewsCategory } from "@/lib/news"

type CategoriesNavProps = {
  category: NewsCategory
  onCategoryChange: (category: NewsCategory) => void
}

export function CategoriesNav({ category, onCategoryChange }: CategoriesNavProps) {
  return (
    <nav aria-label="Categorias" className="border-b border-border bg-card">
      <div className="category-scroll mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-5 py-3 md:flex-wrap md:px-8 lg:gap-1">
        {NEWS_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onCategoryChange(item)}
            aria-pressed={category === item}
            className="shrink-0 rounded-full border border-transparent px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground lg:px-2"
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  )
}
