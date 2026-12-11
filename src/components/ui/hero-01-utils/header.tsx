import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { ArrowUpRight, Menu } from "lucide-react"

import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export type NavigationSection = {
  title: string
  href: string
  isActive?: boolean
}

export default function Header({ navigationData }: { navigationData: NavigationSection[] }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled ? "border-b border-ink/[0.09] bg-ivory/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" aria-label="Vektor Studio, home" className="rounded-md text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Logo />
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList className="gap-1 space-x-0 rounded-full border border-ink/[0.09] bg-ink/[0.03] p-1 backdrop-blur">
            {navigationData.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink asChild>
                  <NavLink
                    to={item.href}
                    end={item.href === "/"}
                    className={({ isActive }) =>
                      cn(
                        "inline-flex h-9 items-center rounded-full px-4 text-sm font-semibold text-umber transition-colors hover:bg-ink/[0.06] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        (isActive || item.isActive) && "bg-ink/[0.09] text-ink",
                      )
                    }
                  >
                    {item.title}
                  </NavLink>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden h-11 rounded-xl px-5 font-bold sm:inline-flex"
          >
            <Link to="/contact">
              Start a project <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-11 rounded-full text-ink lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full border-ink/[0.09] bg-ivory-glow p-0 sm:max-w-md">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-full flex-col px-6 pb-8 pt-6">
                <Logo className="text-[15px]" />
                <nav className="mt-12 flex flex-col" aria-label="Mobile">
                  {navigationData.map((item) => (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.href === "/"}
                      className={({ isActive }) =>
                        cn(
                          "flex min-h-14 items-center border-b border-ink/[0.09] text-3xl font-extrabold tracking-tight text-umber transition-colors hover:text-ink",
                          isActive && "text-ink",
                        )
                      }
                    >
                      {item.title}
                    </NavLink>
                  ))}
                </nav>
                <Button asChild className="mt-auto h-14 w-full rounded-xl text-base font-bold">
                  <Link to="/contact">Start a project</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
