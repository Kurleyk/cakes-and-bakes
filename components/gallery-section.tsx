import Image from 'next/image'
import { galleryImages } from '@/lib/products'

export function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="mb-12 max-w-xl">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Gallery
          </span>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            A taste of our recent creations
          </h2>
        </div>

        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[260px] md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <div
              key={image.src}
              className={`relative overflow-hidden rounded-2xl border border-border ${
                index === 0 ? 'col-span-2 row-span-2 md:col-span-1 md:row-span-2' : ''
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
