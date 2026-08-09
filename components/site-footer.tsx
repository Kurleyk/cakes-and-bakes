import { AtSign, Mail, Phone } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-serif text-2xl font-semibold">Cakes and Bakes</p>
          <p className="mt-1 text-xs uppercase tracking-[0.35em] text-primary-foreground/70">
            Custom Bakery
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/80">
            Handcrafted cakes, cupcakes, cookies, and pastries — baked to order
            for life&apos;s sweetest moments.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
            Explore
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li><a href="#menu" className="text-primary-foreground/85 transition-colors hover:text-primary-foreground">Menu</a></li>
            <li><a href="#gallery" className="text-primary-foreground/85 transition-colors hover:text-primary-foreground">Gallery</a></li>
            <li><a href="#about" className="text-primary-foreground/85 transition-colors hover:text-primary-foreground">Our Story</a></li>
            <li><a href="#order" className="text-primary-foreground/85 transition-colors hover:text-primary-foreground">Place an Order</a></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
            Get in touch
          </p>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li className="flex items-center gap-3 text-primary-foreground/85">
              <Mail className="size-4" /> hello@cakes-bakes.com
            </li>
            <li className="flex items-center gap-3 text-primary-foreground/85">
              <Phone className="size-4" /> (555) 000-0000
            </li>
            <li className="flex items-center gap-3 text-primary-foreground/85">
              <AtSign className="size-4" /> @cakesandbakes
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-primary-foreground/60 sm:flex-row md:px-8">
          <p>© {new Date().getFullYear()} Cakes and Bakes. All rights reserved.</p>
          <p>Baked fresh with love.</p>
        </div>
      </div>
    </footer>
  )
}
