'use client'

import Image from 'next/image'
import { Plus } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { products } from '@/lib/products'

export function MenuSection() {
  const { addItem } = useCart()

  return (
    <section id="menu" className="scroll-mt-20 bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              The Menu
            </span>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Order our signature treats
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
            Add favorites to your cart, then tell us the details. Flavors,
            colors, and dietary needs are all customizable at checkout.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                  {product.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-semibold text-foreground">
                      ${product.price}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {product.unit}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addItem(product)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Plus className="size-4" />
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
