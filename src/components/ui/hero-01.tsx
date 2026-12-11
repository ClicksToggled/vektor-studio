import {
  siFigma,
  siFramer,
  siGoogleanalytics,
  siNextdotjs,
  siReact,
  siShopify,
  siStripe,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWebflow,
  siWordpress,
} from "simple-icons"

import HeroSection from "@/components/ui/hero-01-utils/hero"
import type { NavigationSection } from "@/components/ui/hero-01-utils/header"
import Header from "@/components/ui/hero-01-utils/header"
import BrandSlider, { type BrandList } from "@/components/ui/hero-01-utils/brand-slider"
import type { AvatarList } from "@/components/ui/hero-01-utils/hero"
import { nav } from "@/lib/site"

// Add real client photos here once clients agree to be shown. Empty hides the row.
export const avatarList: AvatarList[] = []

export const navigationData: NavigationSection[] = nav.map((n) => ({ title: n.title, href: n.href }))

export const brandList: BrandList[] = [
  siFigma, siReact, siNextdotjs, siTailwindcss, siTypescript, siVercel,
  siWebflow, siFramer, siShopify, siWordpress, siStripe, siGoogleanalytics,
].map((i) => ({ name: i.title, path: i.path, hex: i.hex }))

/** The hero without the header (the site layout renders the header once). The tools strip sits at the foot of the home page. */
export function HeroBlock() {
  return (
    <>
      <HeroSection avatarList={avatarList} />
    </>
  )
}

export default function AgencyHeroSection() {
  return (
    <div className="relative">
      <Header navigationData={navigationData} />
      <main id="main">
        <HeroBlock />
        <BrandSlider brandList={brandList} />
      </main>
    </div>
  )
}
