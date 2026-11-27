import { Bell, CheckCircle2, QrCode, Smartphone, UtensilsCrossed } from 'lucide-react'
import { Reveal, SectionHeading } from './ui'

const steps = [
  {
    step: '01',
    title: 'Restaurant creates its digital menu',
    description:
      'Add your categories, dishes, and prices in the Tables.com admin dashboard, then generate table-specific QR codes for your dining room.',
    visual: (
      <div className="mt-6 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5">
        <div className="flex items-center justify-between border-b border-zinc-200/70 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800">
            <UtensilsCrossed className="h-3.5 w-3.5 text-orange-500" />
            Menu Builder
          </span>
          <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-700">
            Published
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-zinc-200/70">
            <span className="font-medium text-zinc-800">Starters &amp; Mains</span>
            <span className="text-zinc-500">QR Ready</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-zinc-200/70">
            <span className="font-medium text-zinc-800">Table 01 – Table 20</span>
            <QrCode className="h-3.5 w-3.5 text-orange-500" />
          </div>
        </div>
      </div>
    ),
  },
  {
    step: '02',
    title: 'Customers scan and order from their tables',
    description:
      'Diners scan the QR code at their table, browse up-to-date items on their own phone, submit orders directly, or call a waiter with one tap.',
    visual: (
      <div className="mt-6 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5">
        <div className="flex items-center justify-between border-b border-zinc-200/70 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800">
            <Smartphone className="h-3.5 w-3.5 text-orange-500" />
            Table 06 · Guest Phone
          </span>
          <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-600 ring-1 ring-zinc-200">
            Browser
          </span>
        </div>
        <div className="mt-2.5 space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-zinc-200/70">
            <span className="font-medium text-zinc-800">2× Pasta Alfredo</span>
            <span className="tabular font-semibold text-zinc-900">$32.00</span>
          </div>
          <div className="flex gap-2">
            <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-white py-1.5 text-[11px] font-semibold text-zinc-700 ring-1 ring-zinc-200">
              <Bell className="h-3 w-3 text-orange-500" />
              Call Waiter
            </span>
            <span className="inline-flex flex-1 items-center justify-center rounded-lg bg-orange-500 py-1.5 text-[11px] font-semibold text-white">
              Place Order
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    step: '03',
    title: 'Restaurant staff manage incoming orders',
    description:
      'Orders and waiter alerts appear immediately in the dashboard organized by table so kitchen and floor teams can coordinate effortlessly.',
    visual: (
      <div className="mt-6 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
        <div className="flex items-center justify-between border-b border-emerald-200/60 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            Live Order Queue
          </span>
          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
            Synced
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-emerald-200/70">
            <span className="font-semibold text-zinc-900">Table 06 · #1048</span>
            <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-700">
              Preparing
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-emerald-200/70">
            <span className="font-semibold text-zinc-900">Table 02 · #1045</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              Served
            </span>
          </div>
        </div>
      </div>
    ),
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-zinc-100 bg-orange-50/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="From menu setup to table service in three simple steps"
            description="No complex hardware rollouts. Set up your menu, place QR codes on your tables, and start receiving structured table orders."
          />
        </Reveal>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {steps.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 90}>
              <div className="relative flex h-full flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="tabular inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 font-display text-sm font-bold text-white shadow-xs">
                      {item.step}
                    </span>
                    {idx < steps.length - 1 && (
                      <span className="hidden text-xs font-medium text-zinc-400 lg:inline">
                        Step {idx + 1} → {idx + 2}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>

                {item.visual}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
