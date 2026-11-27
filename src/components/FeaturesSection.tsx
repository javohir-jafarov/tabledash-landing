import {
  BellRing,
  ClipboardList,
  LayoutDashboard,
  QrCode,
  SlidersHorizontal,
  Utensils,
} from 'lucide-react'
import { Reveal, SectionHeading } from './ui'

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-b border-zinc-100 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Platform Capabilities"
            title="Everything your dining room needs, built into one platform"
            description="Every feature in Tables.com is designed around table-side convenience for guests and clear operational control for restaurant teams."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* 1. Digital QR / table-based menus */}
          <Reveal delayMs={40}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200/70">
                  <QrCode className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-zinc-900">
                  Digital QR Table Menus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Generate unique QR codes linked directly to each table. Guests
                  scan and browse your full menu on their mobile browser—no app
                  installs required.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-zinc-700">
                  tables.com/m/table-12
                </span>
                <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-orange-600 ring-1 ring-orange-200">
                  Table 12
                </span>
              </div>
            </article>
          </Reveal>

          {/* 2. Easy menu and product management */}
          <Reveal delayMs={80}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200/70">
                  <SlidersHorizontal className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-zinc-900">
                  Easy Menu &amp; Product Management
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Organize categories, adjust prices, edit item descriptions, and
                  toggle dish availability on or off whenever stock changes.
                </p>
              </div>
              <div className="mt-6 space-y-2 rounded-xl border border-zinc-100 bg-zinc-50 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-zinc-800">
                    Truffle Flatbread
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Available
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-zinc-500">
                    Seasonal Berry Tart
                  </span>
                  <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-[11px] font-semibold text-zinc-600">
                    Sold Out
                  </span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 3. Table-based ordering */}
          <Reveal delayMs={120}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200/70">
                  <Utensils className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-zinc-900">
                  Table-Based Ordering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Every order placed from a table QR link is automatically tagged
                  with the exact table number, eliminating manual entry errors.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 px-3.5 py-2.5 text-xs">
                <span className="font-medium text-zinc-700">
                  2 items · Guest cart
                </span>
                <span className="rounded-lg bg-orange-500 px-2.5 py-1 font-semibold text-white">
                  Send to Table 05
                </span>
              </div>
            </article>
          </Reveal>

          {/* 4. Real-time order management */}
          <Reveal delayMs={160}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-zinc-900">
                  Real-Time Order Management
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Receive incoming table orders the moment guests submit them and
                  move tickets smoothly from new to preparing to served.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 rounded-xl border border-zinc-100 bg-zinc-50 p-2.5 text-[11px] font-semibold">
                <span className="flex-1 rounded-lg bg-white py-1 text-center text-zinc-600 ring-1 ring-zinc-200">
                  New
                </span>
                <span className="flex-1 rounded-lg bg-orange-500 py-1 text-center text-white">
                  Preparing
                </span>
                <span className="flex-1 rounded-lg bg-emerald-50 py-1 text-center text-emerald-700 ring-1 ring-emerald-200">
                  Served
                </span>
              </div>
            </article>
          </Reveal>

          {/* 5. Waiter call functionality */}
          <Reveal delayMs={200}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200/70">
                  <BellRing className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-zinc-900">
                  Waiter Call Functionality
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Guests can request assistance or ask for the bill directly from
                  their table view, sending an immediate alert to floor staff.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-orange-200/80 bg-orange-50/70 px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-zinc-900">
                  Table 09 · Assistance requested
                </span>
                <span className="h-2 w-2 rounded-full bg-orange-500" />
              </div>
            </article>
          </Reveal>

          {/* 6. Restaurant administration dashboard */}
          <Reveal delayMs={240}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                  <LayoutDashboard className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-zinc-900">
                  Restaurant Admin Dashboard
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Manage tables, menu items, active orders, and waiter requests in
                  one clean administrative interface built for busy shifts.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl border border-zinc-100 bg-zinc-50 p-2.5 text-center text-[11px] font-semibold">
                <div className="rounded-lg bg-white py-1.5 text-zinc-800 ring-1 ring-zinc-200/70">
                  Menu
                </div>
                <div className="rounded-lg bg-white py-1.5 text-orange-600 ring-1 ring-orange-200">
                  Orders
                </div>
                <div className="rounded-lg bg-white py-1.5 text-emerald-700 ring-1 ring-emerald-200">
                  Tables
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
