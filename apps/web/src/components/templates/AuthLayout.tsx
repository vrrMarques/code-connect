import type { ReactNode } from 'react'
import { BrandWatermark } from '../atoms/BrandWatermark'

type AuthLayoutProps = {
  bannerAlt: string
  bannerSrc: string
  children: ReactNode
}

export function AuthLayout({ bannerAlt, bannerSrc, children }: AuthLayoutProps) {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden bg-[#020d10] px-5 py-8 text-[#f2f2f2] sm:px-8">
      <BrandWatermark className="-left-8 -top-6 hidden md:block" />
      <BrandWatermark className="-bottom-14 right-0 hidden rotate-180 md:block" />

      <section
        aria-label="Autenticação Code Connect"
        className="relative z-10 grid w-full max-w-[995px] items-center gap-8 rounded-[28px] bg-[#1c2222] px-6 py-6 shadow-2xl shadow-black/30 md:grid-cols-[407px_minmax(0,1fr)] md:px-[76px] md:py-[55px]"
      >
        <div className="order-2 mx-auto w-full max-w-[407px] md:order-1">
          <img
            alt={bannerAlt}
            className="aspect-[407/628] w-full object-cover"
            height="628"
            src={bannerSrc}
            width="407"
          />
        </div>
        <div className="order-1 mx-auto w-full max-w-[348px] md:order-2">{children}</div>
      </section>
    </main>
  )
}
