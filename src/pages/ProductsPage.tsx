import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getAllCategories, type Category, type Product } from '../data/products'

type ProductGroup = 'all' | 'air-filters' | 'filter-media'

const AIR_FILTER_SLUGS = new Set([
  'panel-filters',
  'bag-filters',
  'hepa-filters',
  'activated-carbon-filters',
  'compact-filters',
  'spray-booth-filters',
  'grease-filters',
  'holding-frames',
  'home-ventilation',
])

const FILTER_MEDIA_SLUGS = new Set([
  'cooler-media',
  'spray-booth-media',
  'synthetic-media',
])

const AIR_FILTER_ORDER = [
  'panel-filters',
  'bag-filters',
  'hepa-filters',
  'activated-carbon-filters',
  'compact-filters',
  'spray-booth-filters',
  'grease-filters',
  'holding-frames',
  'home-ventilation',
]

const FILTER_MEDIA_ORDER = [
  'cooler-media',
  'spray-booth-media',
  'synthetic-media',
]

function sortBySlugOrder(categories: Category[], order: string[]): Category[] {
  const index = new Map(order.map((slug, i) => [slug, i]))
  return [...categories].sort(
    (a, b) => (index.get(a.slug) ?? 99) - (index.get(b.slug) ?? 99)
  )
}

interface ProductWithCategory {
  product: Product
  category: Category
}

function ProductCard({ product, category }: ProductWithCategory) {
  return (
    <Link
      to={`/products/${category.slug}/${product.id}`}
      className="group block no-underline bg-(--color-surface-elevated) border border-(--color-border-subtle) rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 hover:border-(--color-text-inverse)"
    >
      <div className="aspect-4/3 bg-(--color-surface-strong) border-b border-(--color-border-subtle) flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="max-w-[70%] max-h-[70%] object-contain"
          />
        ) : (
          <div
            className="w-30 h-30 border-2 border-dashed border-(--color-text-tertiary) rounded-sm flex items-center justify-center"
            aria-hidden="true"
          >
            <span
              className="text-(--color-text-tertiary) text-[12px] uppercase tracking-wider font-medium"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Image
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <p
          className="m-0 text-[12px] leading-4 text-(--color-text-inverse) font-medium mb-2 uppercase tracking-[0.02em]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {category.name}
        </p>

        <h3
          className="m-0 text-[20px] leading-7 font-semibold text-(--color-text-secondary) mb-2 group-hover:text-(--color-text-inverse) transition-colors"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {product.name}
        </h3>

        <p
          className="m-0 text-[14px] leading-5 text-(--color-text-accent) font-medium mb-3 uppercase tracking-[0.02em]"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {product.classification || 'Filter'}
        </p>

        <p
          className="m-0 text-[14px] leading-5.5 text-(--color-text-tertiary) font-normal"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {product.cardDescription}
        </p>
      </div>
    </Link>
  )
}

function ProductsPage() {
  const [activeGroup, setActiveGroup] = useState<ProductGroup>('all')
  const allCategories = getAllCategories()

  const airFilterCategories = useMemo(
    () =>
      sortBySlugOrder(
        allCategories.filter((c) => AIR_FILTER_SLUGS.has(c.slug)),
        AIR_FILTER_ORDER
      ),
    [allCategories]
  )

  const filterMediaCategories = useMemo(
    () =>
      sortBySlugOrder(
        allCategories.filter((c) => FILTER_MEDIA_SLUGS.has(c.slug)),
        FILTER_MEDIA_ORDER
      ),
    [allCategories]
  )

  const totalProducts = useMemo(
    () => allCategories.reduce((sum, cat) => sum + cat.products.length, 0),
    [allCategories]
  )

  const visibleSections = useMemo(() => {
    const sections: { key: Exclude<ProductGroup, 'all'>; title: string; categories: Category[] }[] = []

    if (activeGroup === 'all' || activeGroup === 'air-filters') {
      sections.push({
        key: 'air-filters',
        title: 'Air Filters',
        categories: airFilterCategories,
      })
    }

    if (activeGroup === 'all' || activeGroup === 'filter-media') {
      sections.push({
        key: 'filter-media',
        title: 'Filter Media',
        categories: filterMediaCategories,
      })
    }

    return sections
  }, [activeGroup, airFilterCategories, filterMediaCategories])

  const visibleCount = useMemo(() => {
    return visibleSections.reduce(
      (sum, section) =>
        sum + section.categories.reduce((s, cat) => s + cat.products.length, 0),
      0
    )
  }, [visibleSections])

  const filterTabs: { key: ProductGroup; label: string }[] = [
    { key: 'all', label: 'All Products' },
    { key: 'air-filters', label: 'Air Filters' },
    { key: 'filter-media', label: 'Filter Media' },
  ]

  return (
    <div className="min-h-screen bg-(--color-surface-strong)">
      <Navbar />

      {/* Navbar height spacer */}
      <div aria-hidden="true" className="h-24" />

      <main id="main-content">
        {/* Page Header */}
        <section className="py-16 px-(--space-4) md:px-(--space-6) bg-(--color-surface-base) border-b border-(--color-border-subtle)">
          <div className="max-w-7xl mx-auto">
            <span
              className="inline-block px-3 py-1.5 border border-(--color-text-inverse) text-(--color-text-inverse) text-[12px] leading-4 tracking-wider uppercase font-medium bg-(--color-text-inverse)/10 rounded-sm mb-4"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Product Catalogue
            </span>
            <h1
              className="m-0 text-[40px] leading-12 sm:text-[48px] sm:leading-14 tracking-[-0.02em] font-extrabold uppercase text-(--color-text-secondary) mb-4"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Our Products
            </h1>
            <p
              className="m-0 text-[18px] leading-7 text-(--color-text-tertiary) font-normal max-w-3xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Browse our full range of industrial air filters and filter media — engineered for precision,
              reliability, and demanding commercial environments.
            </p>
            <p
              className="m-0 mt-4 text-[14px] leading-5 text-(--color-text-tertiary)"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {visibleCount} of {totalProducts} products
            </p>
          </div>
        </section>

        {/* Group Filter Tabs */}
        <section className="py-4 px-(--space-4) md:px-(--space-6) bg-(--color-surface-base) border-b border-(--color-border-subtle)">
          <div className="max-w-7xl mx-auto flex flex-wrap gap-3">
            {filterTabs.map((tab) => {
              const isActive = activeGroup === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveGroup(tab.key)}
                  aria-pressed={isActive}
                  className={`px-5 py-2.5 rounded-sm text-[13px] leading-4 uppercase tracking-[0.02em] font-medium transition-all border cursor-pointer ${
                    isActive
                      ? 'bg-(--color-text-inverse) text-(--color-text-on-dark) border-(--color-text-inverse)'
                      : 'bg-(--color-surface-elevated) text-(--color-text-secondary) border-(--color-border-subtle) hover:border-(--color-text-inverse) hover:text-(--color-text-inverse)'
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Products by Group */}
        {visibleSections.map((section) => (
          <section
            key={section.key}
            className="py-16 px-(--space-4) md:px-(--space-6) bg-(--color-surface-base) border-b border-(--color-border-subtle) last:border-b-0"
            aria-labelledby={`${section.key}-heading`}
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                <div>
                  <h2
                    id={`${section.key}-heading`}
                    className="m-0 text-[28px] leading-9 sm:text-[32px] sm:leading-10 tracking-[-0.01em] font-bold uppercase text-(--color-text-secondary) border-l-4 border-(--color-text-inverse) pl-5"
                    style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                  >
                    {section.title}
                  </h2>
                  <p
                    className="m-0 mt-3 text-[15px] leading-6 text-(--color-text-tertiary) max-w-2xl pl-6"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {section.key === 'air-filters'
                      ? 'High-performance filtration systems for HVAC, industrial, commercial kitchen, and cleanroom applications.'
                      : 'Specialized media for evaporative cooling, spray booths, and pre-filtration applications.'}
                  </p>
                </div>
              </div>

              {section.categories.map((category) => (
                <div key={category.id} className="mb-14 last:mb-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                    <div>
                      <h3
                        className="m-0 text-[20px] leading-7 font-semibold text-(--color-text-secondary)"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {category.name}
                      </h3>
                      <p
                        className="m-0 mt-1 text-[14px] leading-5 text-(--color-text-tertiary)"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {category.products.length} product{category.products.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <Link
                      to={`/products/${category.slug}`}
                      className="inline-flex items-center text-(--color-text-inverse) uppercase text-[13px] leading-4 tracking-[0.02em] font-medium no-underline hover:opacity-80 transition-opacity"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      View category →
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {category.products.map((product) => (
                      <ProductCard
                        key={`${category.slug}-${product.id}`}
                        product={product}
                        category={category}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Empty state (shouldn't happen with current data) */}
        {visibleSections.every((s) => s.categories.length === 0) && (
          <section className="py-16 px-(--space-4) md:px-(--space-6) bg-(--color-surface-base)">
            <div className="max-w-7xl mx-auto text-center">
              <p className="text-(--color-text-tertiary)">No products found in this group.</p>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default ProductsPage
