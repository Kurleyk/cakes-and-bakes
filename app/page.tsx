import { CartProvider } from '@/components/cart-provider'
import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { MenuSection } from '@/components/menu-section'
import { GallerySection } from '@/components/gallery-section'
import { AboutSection } from '@/components/about-section'
import { OrderFormSection } from '@/components/order-form-section'
import { CartDrawer } from '@/components/cart-drawer'
import { SiteFooter } from '@/components/site-footer'

export default function HomePage() {
  return (
    <CartProvider>
      <SiteHeader />
      <main>
        <HeroSection />
        <MenuSection />
        <GallerySection />
        <AboutSection />
        <OrderFormSection />
      </main>
      <SiteFooter />
      <CartDrawer />
    </CartProvider>
  )
}
