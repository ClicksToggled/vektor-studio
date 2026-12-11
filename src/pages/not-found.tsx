import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

import { PageHero, PrimaryCta, Section, SecondaryCta } from "@/components/site/parts"

const pages = [
  { to: "/services", title: "Services", text: "New sites, redesigns, landing pages, shops and care." },
  { to: "/pricing", title: "Pricing", text: "Fixed prices in LKR, from Launch to Commerce." },
  { to: "/work", title: "Work", text: "Sample sites for four different trades." },
  { to: "/about", title: "About", text: "Who we are and how a project runs." },
]

/** Shown for any address the site does not have. */
export default function NotFound() {
  const { pathname } = useLocation()

  // Tell browsers and search engines this is not a real page.
  useEffect(() => {
    const title = document.title
    document.title = "Page not found | Vektor Studio"
    const robots = document.createElement("meta")
    robots.name = "robots"
    robots.content = "noindex"
    document.head.appendChild(robots)
    return () => {
      document.title = title
      robots.remove()
    }
  }, [])

  return (
    <>
      <PageHero
        title={
          <>
            <span className="mb-4 block text-base font-bold tracking-normal text-gold-deep">Error 404</span>
            This page took a wrong turn.
          </>
        }
        text={
          <>
            We could not find <span className="break-all font-semibold text-ink">{pathname}</span>. The link may be old or mistyped.
            Everything on the site is one click away below.
          </>
        }
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryCta to="/">Go to the home page</PrimaryCta>
          <SecondaryCta to="/contact">Start a project</SecondaryCta>
        </div>
      </PageHero>

      <Section className="pt-4 md:pt-8">
        <nav aria-label="Pages on this site" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pages.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="group flex flex-col justify-between gap-10 rounded-3xl border border-ink/[0.09] bg-card p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"
            >
              <ArrowUpRight className="size-5 text-gold-deep transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span>
                <span className="block text-xl font-bold text-ink">{p.title}</span>
                <span className="mt-1 block text-sm font-medium text-umber">{p.text}</span>
              </span>
            </Link>
          ))}
        </nav>
      </Section>
    </>
  )
}
