import Image from 'next/image'

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-36">
        <div className="flex flex-col">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            Home-Based Custom Bakery
          </span>

          <h1 className="text-balance font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-7xl">
            Handcrafted cakes made for your{' '}
            <span className="italic text-primary">sweetest</span> moments
          </h1>

          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Every cake, cupcake, and cookie at Cakes and Bakes is baked to order in
            small batches — designed around your celebration and finished by
            hand with care.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Browse the Menu
            </a>
            <a
              href="#order"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-8 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Request a Custom Order
            </a>
          </div>

          <dl className="mt-12 flex gap-8 border-t border-border pt-8">
            <div>
              <dt className="text-2xl font-semibold text-foreground md:text-3xl">500+</dt>
              <dd className="text-sm text-muted-foreground">Cakes baked</dd>
            </div>
            <div>
              <dt className="text-2xl font-semibold text-foreground md:text-3xl">100%</dt>
              <dd className="text-sm text-muted-foreground">Made to order</dd>
            </div>
            <div>
              <dt className="text-2xl font-semibold text-foreground md:text-3xl">4.9★</dt>
              <dd className="text-sm text-muted-foreground">Client rating</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl shadow-primary/5">
            <Image
              src="/clients/cakes_and_bakes/images/hero-cake.png"
              alt="An elegant multi-tier custom cake decorated with fresh berries and edible flowers"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-lg sm:block">
            <p className="font-serif text-lg font-semibold text-foreground">Baked fresh</p>
            <p className="text-sm text-muted-foreground">the morning of pickup</p>
          </div>
        </div>
      </div>
    </section>
  )
}
