import { useState } from 'react'
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ChefHat,
  PlayCircle,
  QrCode,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react'

type HeroOrderState = 'new' | 'preparing' | 'served'

export function HeroSection() {
  const [heroOrderState, setHeroOrderState] = useState<HeroOrderState>('preparing')
  const [waiterAlertActive, setWaiterAlertActive] = useState(true)

  const cycleOrderState = () => {
    setHeroOrderState((prev) =>
      prev === 'new' ? 'preparing' : prev === 'preparing' ? 'served' : 'new',
    )
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-100 bg-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/80 px-3.5 py-1.5 text-xs font-semibold text-orange-700">
              <QrCode className="h-3.5 w-3.5 text-orange-600" />
              Restaurant Table &amp; Order Management Platform
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Digital table menus and{' '}
              <span className="text-orange-500">real-time ordering</span> built for
              restaurants.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Tables.com connects every dining table directly to your kitchen and floor
              team. Guests scan a table QR code to browse menus, place orders, and call
              a waiter—while staff manage everything from one live dashboard.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://table-tide-ordering.lovable.app/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-800 shadow-2xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                <PlayCircle className="h-4 w-4 text-orange-500" />
                See How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-zinc-100 pt-6 text-xs font-medium text-zinc-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                QR menu per table
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Live order queue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Instant waiter alerts
              </span>
            </div>
          </div>

          {/* Interface Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Desktop Admin Dashboard Card */}
              <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-3 shadow-xl shadow-zinc-900/5 sm:p-4">
                <div className="rounded-xl border border-zinc-200 bg-white">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500 text-white">
                        <UtensilsCrossed className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-zinc-900">
                          Tables Admin
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Main Dining Floor
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live Orders
                    </span>
                  </div>

                  {/* Table Pills Row */}
                  <div className="grid grid-cols-4 gap-2 border-b border-zinc-100 bg-zinc-50/50 px-4 py-3">
                    {[
                      { id: 'T-01', label: 'Served', tone: 'emerald' },
                      { id: 'T-04', label: 'Ordering', tone: 'orange' },
                      { id: 'T-07', label: 'Waiter', tone: 'amber' },
                      { id: 'T-09', label: 'Open', tone: 'zinc' },
                    ].map((table) => (
                      <div
                        key={table.id}
                        className="rounded-lg border border-zinc-200/80 bg-white px-2.5 py-2"
                      >
                        <p className="tabular text-xs font-bold text-zinc-900">
                          {table.id}
                        </p>
                        <p
                          className={`mt-0.5 text-[10px] font-semibold ${
                            table.tone === 'emerald'
                              ? 'text-emerald-600'
                              : table.tone === 'orange'
                                ? 'text-orange-600'
                                : table.tone === 'amber'
                                  ? 'text-amber-600'
                                  : 'text-zinc-400'
                          }`}
                        >
                          {table.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Active Queue */}
                  <div className="space-y-2.5 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
                        Incoming Table Queue
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        Click status to preview
                      </span>
                    </div>

                    {/* Interactive Order Row */}
                    <div className="rounded-xl border border-zinc-200 bg-white p-3 shadow-2xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="tabular rounded-md bg-orange-50 px-2 py-0.5 text-xs font-bold text-orange-700">
                              Table 04
                            </span>
                            <span className="tabular text-xs font-medium text-zinc-400">
                              #1042
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs font-medium text-zinc-800">
                            2× Wood-Fired Margherita, 1× Citrus Soda
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={cycleOrderState}
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                            heroOrderState === 'served'
                              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                              : heroOrderState === 'preparing'
                                ? 'bg-orange-50 text-orange-700 ring-1 ring-orange-200'
                                : 'bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200'
                          }`}
                          title="Click to cycle order status"
                        >
                          <ChefHat className="h-3 w-3" />
                          {heroOrderState === 'new'
                            ? 'New Order'
                            : heroOrderState === 'preparing'
                              ? 'Preparing'
                              : 'Served'}
                        </button>
                      </div>
                    </div>

                    {/* Interactive Waiter Call Row */}
                    <div
                      className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition-colors ${
                        waiterAlertActive
                          ? 'border-orange-200 bg-orange-50/70'
                          : 'border-emerald-200 bg-emerald-50/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                            waiterAlertActive
                              ? 'bg-orange-500 text-white'
                              : 'bg-emerald-600 text-white'
                          }`}
                        >
                          <Bell className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-zinc-900">
                            {waiterAlertActive
                              ? 'Table 07 requested a waiter'
                              : 'Table 07 waiter request resolved'}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            {waiterAlertActive ? 'Patio section' : 'Handled by floor staff'}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setWaiterAlertActive((v) => !v)}
                        className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 cursor-pointer"
                      >
                        {waiterAlertActive ? 'Acknowledge' : 'Re-trigger'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Customer Phone Preview */}
              <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-lg shadow-zinc-900/10 sm:absolute sm:-bottom-5 sm:-right-4 sm:mt-0 sm:w-64">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5">
                  <div>
                    <p className="text-[10px] font-semibold tracking-wide text-orange-600 uppercase">
                      Table 04 Menu
                    </p>
                    <p className="text-xs font-bold text-zinc-900">
                      Guest Mobile View
                    </p>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700">
                    <QrCode className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-2.5 space-y-2">
                  <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-2.5 py-2">
                    <div>
                      <p className="text-xs font-semibold text-zinc-900">
                        Roasted Herb Chicken
                      </p>
                      <p className="tabular text-[11px] text-zinc-500">$18.00</p>
                    </div>
                    <span className="rounded-md bg-orange-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                      Add
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700">
                      <Bell className="h-3 w-3 text-orange-500" />
                      Call Waiter
                    </span>
                    <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                      <ShoppingBag className="h-3 w-3 text-orange-400" />
                      Order (3)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
