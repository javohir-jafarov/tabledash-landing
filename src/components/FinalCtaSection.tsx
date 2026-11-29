import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Reveal } from './ui'

export function FinalCtaSection() {
  const [restaurantName, setRestaurantName] = useState('')
  const [email, setEmail] = useState('')
  const [tableRange, setTableRange] = useState('10–25 tables')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!restaurantName.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="get-started" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-zinc-200/80 bg-zinc-900 p-8 shadow-xl sm:p-12 lg:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-orange-300 uppercase ring-1 ring-orange-400/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                  Get Started with Tables.com
                </span>

                <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Bring QR menus and real-time table ordering to your restaurant.
                </h2>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-300">
                  Set up your digital menu, assign QR codes to your dining tables,
                  and give your staff a single live dashboard for orders and waiter
                  calls.
                </p>

                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-zinc-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Digital QR table menus
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Real-time order management
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Waiter call alerts
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-lg sm:p-7">
                  {submitted ? (
                    <div className="py-6 text-center">
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <CheckCircle2 className="h-6 w-6" />
                      </span>
                      <h3 className="mt-4 font-display text-xl font-bold text-zinc-900">
                        Workspace request received
                      </h3>
                      <p className="mt-2 text-sm text-zinc-600">
                        We prepared your onboarding details for{' '}
                        <span className="font-semibold text-zinc-900">
                          {restaurantName}
                        </span>{' '}
                        ({tableRange}). Check{' '}
                        <span className="font-semibold text-zinc-900">
                          {email}
                        </span>{' '}
                        for next steps.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false)
                          setRestaurantName('')
                          setEmail('')
                        }}
                        className="mt-6 inline-flex items-center rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                      >
                        Submit another restaurant
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-zinc-900">
                          Request restaurant access
                        </h3>
                        <p className="mt-1 text-xs text-zinc-500">
                          Tell us about your venue to set up your Tables.com
                          dashboard.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="restaurant-name"
                          className="block text-xs font-semibold text-zinc-700"
                        >
                          Restaurant name
                        </label>
                        <input
                          id="restaurant-name"
                          type="text"
                          required
                          value={restaurantName}
                          onChange={(e) => setRestaurantName(e.target.value)}
                          placeholder="e.g. Oakwood Bistro"
                          className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="work-email"
                          className="block text-xs font-semibold text-zinc-700"
                        >
                          Work email
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="owner@restaurant.com"
                          className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="table-count"
                          className="block text-xs font-semibold text-zinc-700"
                        >
                          Dining tables
                        </label>
                        <select
                          id="table-count"
                          value={tableRange}
                          onChange={(e) => setTableRange(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                        >
                          <option value="1–10 tables">1–10 tables</option>
                          <option value="10–25 tables">10–25 tables</option>
                          <option value="25–60 tables">25–60 tables</option>
                          <option value="60+ tables">60+ tables</option>
                        </select>
                      </div>

                      <a
                        href="https://table-tide-ordering.lovable.app/login"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-orange-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 cursor-pointer"
                      >
                        Get Started
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
