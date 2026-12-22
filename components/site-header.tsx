import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { navItems } from "@/data/portfolio";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50 bg-background/90 backdrop-blur">
      <div className="relative mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#hero"
          className="btn-motion text-xl font-semibold tracking-tight hover:text-accent"
        >
          Laraib <span className="logo-slash text-accent">/</span>
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link text-sm text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
