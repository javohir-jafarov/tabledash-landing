import { BrandLogo } from './ui'

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/60 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#top" aria-label="Tables.com">
              <BrandLogo />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-600">
              Restaurant management platform for digital QR table menus,
              table-based ordering, waiter calls, and real-time order control.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
              <li>
                <a href="#features" className="hover:text-orange-600">
                  Digital QR Menus
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-orange-600">
                  Table Ordering
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-orange-600">
                  Waiter Call Alerts
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-orange-600">
                  Admin Dashboard
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
              <li>
                <a href="#problem-solution" className="hover:text-orange-600">
                  Problem &amp; Solution
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-orange-600">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#showcase" className="hover:text-orange-600">
                  Product Showcase
                </a>
              </li>
              <li>
                <a href="https://table-tide-ordering.lovable.app/login" className="hover:text-orange-600">
                  Get Started
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
              <li>
                <a href="#get-started" className="hover:text-orange-600">
                  Contact Sales
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-orange-600">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-orange-600">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Tables.com. All rights reserved.</p>
          <p>Built for modern restaurant dining rooms.</p>
        </div>
      </div>
    </footer>
  )
}
