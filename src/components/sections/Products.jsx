import { MessageCircle } from 'lucide-react'
import { useContent } from '../../i18n/language'
import { cx } from '../../lib/cx'
import { format } from '../../lib/format'
import Section from '../layout/Section'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

function ProductCard({ product, index, labels, shop }) {
  const message = format(labels.whatsappMessage, { product: product.name })
  const href = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(message)}`

  return (
    <Reveal delay={Math.min(index * 0.04, 0.24)} className="min-w-0">
      <article className="card card-hover group flex h-full min-w-0 flex-col overflow-hidden">
        <div className="relative aspect-square overflow-hidden bg-white">
          <img
            src={product.image}
            alt={product.name}
            width="600"
            height="600"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          <span
            className={cx(
              'absolute top-2 left-2 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold backdrop-blur',
              product.available
                ? 'bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:ring-emerald-400/30'
                : 'bg-red-500/10 text-red-600 ring-1 ring-red-500/25 dark:text-red-300',
            )}
          >
            <span
              aria-hidden="true"
              className={cx(
                'size-1.5 rounded-full',
                product.available ? 'bg-emerald-500' : 'bg-red-500',
              )}
            />
            {product.available ? labels.available : labels.outOfStock}
          </span>

          <span className="absolute top-2 right-2 hidden rounded-full bg-black/40 px-2 py-1 text-[10px] font-medium text-white/90 backdrop-blur sm:inline-flex">
            {product.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <h3 className="line-clamp-2 text-[13px] leading-snug font-semibold tracking-tight sm:text-sm">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-[11px] text-muted sm:text-xs">{product.note}</p>

          <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold sm:text-xs">
            <span
              aria-hidden="true"
              className={cx(
                'size-1.5 rounded-full',
                product.available ? 'bg-emerald-500' : 'bg-red-500',
              )}
            />
            <span
              className={
                product.available
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }
            >
              {product.available ? labels.inStock : labels.outOfStock}
            </span>
          </div>

          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="press mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-2 text-[11px] font-semibold text-ink hover:border-accent/50 hover:bg-elevated sm:text-xs"
          >
            <MessageCircle size={13} aria-hidden="true" />
            {labels.enquire}
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export default function Products() {
  const { products, shop, ui } = useContent()
  const heading = ui.sections.products
  const labels = ui.products

  return (
    <Section id="products" className="border-y border-line bg-elevated/35">
      <SectionHeading
        eyebrow={heading.eyebrow}
        title={heading.title}
        description={heading.description}
      />

      <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {products.map((product, index) => (
          <ProductCard
            key={product.image}
            product={product}
            index={index}
            labels={labels}
            shop={shop}
          />
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-6 text-xs leading-relaxed text-muted">{labels.stockNote}</p>
      </Reveal>
    </Section>
  )
}
