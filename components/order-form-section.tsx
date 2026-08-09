'use client'

import { useState } from 'react'
import { Check, Clock, Mail, MapPin } from 'lucide-react'
import { useCart } from '@/components/cart-provider'

const inputClass =
  'h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20'

export function OrderFormSection() {
  const { items, subtotal, clearCart } = useCart()
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    clearCart()
  }

  return (
    <section id="order" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Place an Order
            </span>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Let&apos;s bake something special
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Share your event details and any items in your cart. We&apos;ll
              confirm availability, pricing, and pickup or delivery within one
              business day.
            </p>

            <ul className="mt-10 flex flex-col gap-5">
              <li className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Clock className="size-5" />
                </span>
                <div>
                  <p className="font-medium text-foreground">48 hours notice</p>
                  <p className="text-sm text-muted-foreground">
                    Please order at least two days ahead for custom cakes.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="font-medium text-foreground">Pickup & local delivery</p>
                  <p className="text-sm text-muted-foreground">
                    Free pickup, with delivery available within 15 miles.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Mail className="size-5" />
                </span>
                <div>
                  <p className="font-medium text-foreground">hello@cakes-bakes.com</p>
                  <p className="text-sm text-muted-foreground">
                    Prefer email? Reach out and we&apos;ll help you plan.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-accent/25 text-accent-foreground">
                  <Check className="size-7" />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">
                  Thank you!
                </h3>
                <p className="mt-2 max-w-xs text-pretty text-sm text-muted-foreground">
                  Your order request has been received. We&apos;ll be in touch
                  within one business day to confirm the details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 inline-flex h-11 items-center rounded-full border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  Place another order
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {items.length > 0 && (
                  <div className="rounded-xl border border-border bg-secondary/40 p-4">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      In your cart
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {items.map((item) => (
                        <li
                          key={item.product.id}
                          className="flex items-center justify-between text-sm text-foreground"
                        >
                          <span>
                            {item.quantity} × {item.product.name}
                          </span>
                          <span className="tabular-nums">
                            ${item.quantity * item.product.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-sm font-semibold text-foreground">
                      <span>Estimated subtotal</span>
                      <span className="tabular-nums">${subtotal}</span>
                    </div>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Full name
                    </label>
                    <input id="name" name="name" required className={inputClass} placeholder="Jane Doe" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Phone
                    </label>
                    <input id="phone" name="phone" type="tel" className={inputClass} placeholder="(555) 000-0000" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className={inputClass} placeholder="you@email.com" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="date" className="text-sm font-medium text-foreground">
                      Event date
                    </label>
                    <input id="date" name="date" type="date" className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="fulfillment" className="text-sm font-medium text-foreground">
                      Pickup or delivery
                    </label>
                    <select id="fulfillment" name="fulfillment" className={inputClass} defaultValue="Pickup">
                      <option>Pickup</option>
                      <option>Local delivery</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="details" className="text-sm font-medium text-foreground">
                    Order details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Tell us about flavors, colors, servings, theme, and any dietary needs."
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Submit Order Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
