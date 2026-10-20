export type Product = {
  id: string
  name: string
  category: 'Cakes' | 'Cupcakes' | 'Cookies' | 'Pastries'
  description: string
  price: number
  unit: string
  image: string
}

export const products: Product[] = [
  {
    id: 'signature-cake',
    name: 'Signature Custom Cake',
    category: 'Cakes',
    description:
      'A made-to-order layer cake finished in silky buttercream with fresh flowers and gold leaf. Fully customizable flavors and design.',
    price: 68,
    unit: 'per cake',
    image: '/clients/cakes_and_bakes/images/product-cake.png',
  },
  {
    id: 'celebration-cupcakes',
    name: 'Celebration Cupcakes',
    category: 'Cupcakes',
    description:
      'Half-dozen artisan cupcakes with swirled buttercream, delicate sprinkles, and seasonal berries. Perfect for gifting.',
    price: 24,
    unit: 'per 6',
    image: '/clients/cakes_and_bakes/images/product-cupcakes.png',
  },
  {
    id: 'decorated-cookies',
    name: 'Hand-Iced Sugar Cookies',
    category: 'Cookies',
    description:
      'Buttery sugar cookies finished with intricate royal icing in blush, cream, and gold. Custom shapes and monograms available.',
    price: 30,
    unit: 'per dozen',
    image: '/clients/cakes_and_bakes/images/product-cookies.png',
  },
  {
    id: 'pastry-box',
    name: 'French Pastry Box',
    category: 'Pastries',
    description:
      'A curated assortment of flaky croissants, fruit tarts, and éclairs baked fresh the morning of pickup.',
    price: 38,
    unit: 'per box',
    image: '/clients/cakes_and_bakes/images/product-pastries.png',
  },
]

export const galleryImages = [
  { src: '/clients/cakes_and_bakes/images/gallery-1.png', alt: 'Three-tier wedding cake with cascading fresh flowers' },
  { src: '/clients/cakes_and_bakes/images/gallery-2.png', alt: 'Baker piping buttercream flowers onto a custom cake' },
  { src: '/clients/cakes_and_bakes/images/gallery-3.png', alt: 'Custom birthday cake with drip glaze and macarons' },
  { src: '/clients/cakes_and_bakes/images/product-cupcakes.png', alt: 'Assortment of decorated celebration cupcakes' },
  { src: '/clients/cakes_and_bakes/images/product-cookies.png', alt: 'Hand-iced sugar cookies with floral designs' },
  { src: '/clients/cakes_and_bakes/images/hero-cake.png', alt: 'Multi-tier custom cake with berries and edible flowers' },
]
