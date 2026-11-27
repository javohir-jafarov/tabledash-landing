import { AlertCircle, Check, Clock, FileWarning, Sparkles } from 'lucide-react'
import { Reveal, SectionHeading } from './ui'

const traditionalPainPoints = [
  {
    title: 'Static printed menus go out of date',
    detail:
      'Sold-out dishes and seasonal price changes require manual explanations or costly reprints.',
  },
  {
    title: 'Guests wait just to place an order',
    detail:
      'Diners try to wave down busy servers for simple requests, extra drinks, or the check.',
  },
  {
    title: 'Verbal handoffs create order mistakes',
    detail:
      'Manually relaying table requests between floor and kitchen leaves room for missed modifiers.',
  },
  {
    title: 'Limited visibility across active tables',
    detail:
      'Staff lack a single live view showing which tables ordered, which are waiting, and who needs help.',
  },
]

const tablesSolutions = [
  {
    title: 'Always-accurate digital QR menus',
    detail:
      'Update prices, descriptions, or item availability in the admin dashboard and changes reflect immediately.',
  },
  {
    title: 'Direct table-based ordering',
    detail:
      'Guests scan the QR code at their table and send orders straight to your staff queue—no app required.',
  },
  {
    title: 'One-tap waiter call functionality',
    detail:
      'Diners tap once to request a waiter, and staff instantly see the exact table number calling.',
  },
  {
    title: 'One calm, real-time operations view',
    detail:
      'Track incoming orders, preparation stages, and table activity together from one dashboard.',
  },
]

export function ProblemSolutionSection() {
  return (
    <section
      id="problem-solution"
      className="border-b border-zinc-100 bg-zinc-50/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Problem & Solution"
            accent="green"
            title="Replace dining-room friction with structured table service"
            description="Traditional table ordering creates unnecessary delays for guests and guesswork for staff. Tables.com streamlines every step between the table and the kitchen."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Traditional Problem Card */}
          <Reveal delayMs={60}>
            <div className="flex h-full flex-col rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600">
                    <FileWarning className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">
                      Before Tables.com
                    </p>
                    <h3 className="font-display text-xl font-bold text-zinc-900">
                      Traditional Restaurant Ordering
                    </h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                  <Clock className="h-3.5 w-3.5" />
                  Manual
                </span>
              </div>

              <ul className="mt-6 space-y-5">
                {traditionalPainPoints.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Tables.com Solution Card */}
          <Reveal delayMs={140}>
            <div className="flex h-full flex-col rounded-3xl border border-emerald-200/90 bg-white p-6 shadow-sm ring-1 ring-emerald-500/10 sm:p-8">
              <div className="flex items-center justify-between border-b border-emerald-100 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-xs">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase">
                      With Tables.com
                    </p>
                    <h3 className="font-display text-xl font-bold text-zinc-900">
                      Connected Table Operations
                    </h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Real-time
                </span>
              </div>

              <ul className="mt-6 space-y-5">
                {tablesSolutions.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
