import Image from 'next/image'

const highlights = [
  'Baked in small batches from a home kitchen',
  'Premium, seasonal, and locally sourced ingredients',
  'Fully custom flavors, colors, and designs',
]

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <div className="relative order-2 md:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border">
            <Image
              src="/clients/cakes_and_bakes/images/baker.png"
              alt="Amandine, the baker behind Cakes and Bakes, holding a finished custom cake"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="order-1 md:order-2">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Our Story
          </span>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Small-batch baking, made with heart
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            Cakes and Bakes began as Amandine&apos;s love letter to celebration —
            a way to turn birthdays, weddings, and ordinary Tuesdays into
            something a little more special. What started in a home kitchen is
            now a beloved local bakery, still baking every order by hand.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            No two orders are ever the same. We work closely with you to design
            a treat that tastes as beautiful as it looks.
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/25 text-accent-foreground">
                  <span className="size-1.5 rounded-full bg-accent" />
                </span>
                <span className="text-sm text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
