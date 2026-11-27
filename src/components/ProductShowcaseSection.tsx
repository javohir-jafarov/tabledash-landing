import { useMemo, useState } from 'react'
import {
  Bell,
  Check,
  ChefHat,
  ClipboardCheck,
  LayoutGrid,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react'
import { Reveal, SectionHeading } from './ui'

interface MenuItem {
  id: string
  name: string
  category: 'Mains' | 'Sides' | 'Drinks'
  description: string
  price: number
  available: boolean
}

interface OrderTicket {
  id: string
  table: string
  items: string[]
  total: number
  status: 'New' | 'Preparing' | 'Served'
}

const initialMenu: MenuItem[] = [
  {
    id: 'm1',
    name: 'Wood-Fired Margherita',
    category: 'Mains',
    description: 'San Marzano tomato, fior di latte, fresh basil',
    price: 16,
    available: true,
  },
  {
    id: 'm2',
    name: 'Grilled Salmon Bowl',
    category: 'Mains',
    description: 'Herb rice, roasted greens, lemon dressing',
    price: 21,
    available: true,
  },
  {
    id: 'm3',
    name: 'Crispy Rosemary Fries',
    category: 'Sides',
    description: 'Sea salt, roasted garlic dip',
    price: 7,
    available: true,
  },
  {
    id: 'm4',
    name: 'Sparkling Citrus Mint',
    category: 'Drinks',
    description: 'Fresh pressed lemon, mint leaves, soda',
    price: 6,
    available: true,
  },
]

const initialOrders: OrderTicket[] = [
  {
    id: '#1051',
    table: 'Table 03',
    items: ['1× Grilled Salmon Bowl', '1× Sparkling Citrus Mint'],
    total: 27,
    status: 'Preparing',
  },
  {
    id: '#1049',
    table: 'Table 09',
    items: ['2× Wood-Fired Margherita', '1× Crispy Rosemary Fries'],
    total: 39,
    status: 'Served',
  },
]

export function ProductShowcaseSection() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenu)
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | 'Mains' | 'Sides' | 'Drinks'
  >('All')
  const [cart, setCart] = useState<Record<string, number>>({ m1: 1, m4: 1 })
  const [orders, setOrders] = useState<OrderTicket[]>(initialOrders)
  const [waiterCalls, setWaiterCalls] = useState<string[]>(['Table 02'])
  const [adminTab, setAdminTab] = useState<'orders' | 'tables' | 'menu'>('orders')
  const [guestNotice, setGuestNotice] = useState<string | null>(null)
  const [orderCounter, setOrderCounter] = useState(1052)

  const filteredMenu = useMemo(
    () =>
      selectedCategory === 'All'
        ? menuItems
        : menuItems.filter((item) => item.category === selectedCategory),
    [menuItems, selectedCategory],
  )

  const cartEntries = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => {
          const item = menuItems.find((m) => m.id === id)
          return item && item.available ? { item, qty } : null
        })
        .filter((entry): entry is { item: MenuItem; qty: number } => entry !== null),
    [cart, menuItems],
  )

  const cartTotal = cartEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0,
  )

  const cartCount = cartEntries.reduce((sum, entry) => sum + entry.qty, 0)

  const updateCart = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[id] ?? 0) + delta)
      return { ...prev, [id]: nextQty }
    })
  }

  const handlePlaceGuestOrder = () => {
    if (cartEntries.length === 0) return
    const nextId = `#${orderCounter}`
    setOrderCounter((c) => c + 1)

    const newTicket: OrderTicket = {
      id: nextId,
      table: 'Table 07',
      items: cartEntries.map((e) => `${e.qty}× ${e.item.name}`),
      total: cartTotal,
      status: 'New',
    }

    setOrders((prev) => [newTicket, ...prev])
    setCart({})
    setAdminTab('orders')
    setGuestNotice(`Order ${nextId} sent from Table 07 to the Admin Dashboard.`)
  }

  const handleGuestWaiterCall = () => {
    if (!waiterCalls.includes('Table 07')) {
      setWaiterCalls((prev) => ['Table 07', ...prev])
    }
    setAdminTab('orders')
    setGuestNotice('Waiter requested for Table 07 — alert added to dashboard.')
  }

  const advanceOrderStatus = (id: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id) return order
        const nextStatus: OrderTicket['status'] =
          order.status === 'New'
            ? 'Preparing'
            : order.status === 'Preparing'
              ? 'Served'
              : 'Served'
        return { ...order, status: nextStatus }
      }),
    )
  }

  const resolveWaiterCall = (table: string) => {
    setWaiterCalls((prev) => prev.filter((t) => t !== table))
  }

  const toggleMenuAvailability = (id: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, available: !item.available } : item,
      ),
    )
  }

  return (
    <section
      id="showcase"
      className="border-b border-zinc-100 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive Product Showcase"
            accent="green"
            title="See the customer menu and admin dashboard work together"
            description="Try the live preview below: add items or call a waiter from Table 07 on the left, and manage the incoming request in the staff dashboard on the right."
          />
        </Reveal>

        <Reveal delayMs={90}>
          <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Customer QR Menu Mobile Preview */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm rounded-[2rem] border border-zinc-200 bg-zinc-900 p-3 shadow-xl shadow-zinc-900/10">
                <div className="overflow-hidden rounded-[1.5rem] bg-white">
                  {/* Guest App Header */}
                  <div className="border-b border-zinc-100 bg-zinc-50/80 px-4 py-3.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500 text-white">
                          <QrCode className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="text-xs font-bold text-zinc-900">
                            Bistro Demo Menu
                          </p>
                          <p className="text-[11px] font-medium text-orange-600">
                            Dining at Table 07
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleGuestWaiterCall}
                        className="inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-[11px] font-semibold text-orange-700 transition-colors hover:bg-orange-100 cursor-pointer"
                      >
                        <Bell className="h-3 w-3" />
                        Call Waiter
                      </button>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
                      {(['All', 'Mains', 'Sides', 'Drinks'] as const).map(
                        (cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              selectedCategory === cat
                                ? 'bg-zinc-900 text-white'
                                : 'bg-white text-zinc-600 ring-1 ring-zinc-200 hover:bg-zinc-100'
                            }`}
                          >
                            {cat}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Guest Feedback Banner */}
                  {guestNotice && (
                    <div className="flex items-center justify-between gap-2 border-b border-emerald-100 bg-emerald-50 px-4 py-2 text-[11px] font-medium text-emerald-800">
                      <span>{guestNotice}</span>
                      <button
                        type="button"
                        onClick={() => setGuestNotice(null)}
                        className="font-semibold text-emerald-700 underline cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  {/* Menu Items */}
                  <div className="divide-y divide-zinc-100 px-4 py-2">
                    {filteredMenu.map((item) => {
                      const qty = cart[item.id] ?? 0
                      return (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between gap-3 py-3 ${
                            item.available ? '' : 'opacity-50'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-zinc-900">
                              {item.name}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-500">
                              {item.description}
                            </p>
                            <p className="tabular mt-1 text-xs font-bold text-zinc-900">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>

                          {!item.available ? (
                            <span className="shrink-0 rounded-md bg-zinc-100 px-2 py-1 text-[10px] font-semibold text-zinc-500">
                              Unavailable
                            </span>
                          ) : qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => updateCart(item.id, 1)}
                              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-orange-50 px-2.5 text-xs font-semibold text-orange-700 ring-1 ring-orange-200 transition-colors hover:bg-orange-100 cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Add
                            </button>
                          ) : (
                            <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 p-1">
                              <button
                                type="button"
                                onClick={() => updateCart(item.id, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-zinc-700 shadow-2xs hover:bg-zinc-100 cursor-pointer"
                                aria-label={`Remove ${item.name}`}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="tabular w-4 text-center text-xs font-bold text-zinc-900">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCart(item.id, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-500 text-white shadow-2xs hover:bg-orange-600 cursor-pointer"
                                aria-label={`Add one more ${item.name}`}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {/* Sticky Cart Action */}
                  <div className="border-t border-zinc-100 bg-zinc-50 p-4">
                    <button
                      type="button"
                      disabled={cartCount === 0}
                      onClick={handlePlaceGuestOrder}
                      className="flex w-full items-center justify-between rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-zinc-300 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Place Table Order ({cartCount})
                      </span>
                      <span className="tabular">${cartTotal.toFixed(2)}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Restaurant Administration Dashboard */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl shadow-zinc-900/5">
                {/* Dashboard Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 bg-zinc-50/90 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                    </div>
                    <span className="text-xs font-semibold text-zinc-700">
                      Tables.com · Restaurant Administration Dashboard
                    </span>
                  </div>

                  <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1">
                    {(
                      [
                        { id: 'orders', label: 'Orders', icon: ClipboardCheck },
                        { id: 'tables', label: 'Tables', icon: LayoutGrid },
                        { id: 'menu', label: 'Menu', icon: SlidersHorizontal },
                      ] as const
                    ).map((tab) => {
                      const Icon = tab.icon
                      const active = adminTab === tab.id
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setAdminTab(tab.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-zinc-900 text-white'
                              : 'text-zinc-600 hover:text-zinc-900'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {tab.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Dashboard Body */}
                <div className="p-5 sm:p-6">
                  {/* Waiter Call Alert Strip */}
                  {waiterCalls.length > 0 && (
                    <div className="mb-5 space-y-2">
                      {waiterCalls.map((table) => (
                        <div
                          key={table}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-200 bg-orange-50/80 px-4 py-3"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500 text-white">
                              <Bell className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-xs font-bold text-zinc-900">
                                Waiter call from {table}
                              </p>
                              <p className="text-[11px] text-zinc-600">
                                Guest tapped Call Waiter from QR table menu
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => resolveWaiterCall(table)}
                            className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 ring-1 ring-zinc-200 transition-colors hover:bg-emerald-50 hover:text-emerald-700 hover:ring-emerald-200 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Resolve
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {adminTab === 'orders' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">
                          Live Table Order Queue
                        </h3>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          Real-time sync
                        </span>
                      </div>

                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 sm:flex-row sm:items-center"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="rounded-md bg-orange-50 px-2 py-0.5 text-xs font-bold text-orange-700">
                                {order.table}
                              </span>
                              <span className="tabular text-xs font-medium text-zinc-400">
                                {order.id}
                              </span>
                              <span className="tabular text-xs font-bold text-zinc-900">
                                ${order.total.toFixed(2)}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs font-medium text-zinc-700">
                              {order.items.join(' · ')}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                order.status === 'Served'
                                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                                  : order.status === 'Preparing'
                                    ? 'bg-orange-50 text-orange-700 ring-1 ring-orange-200'
                                    : 'bg-zinc-100 text-zinc-800 ring-1 ring-zinc-200'
                              }`}
                            >
                              <ChefHat className="h-3 w-3" />
                              {order.status}
                            </span>

                            {order.status !== 'Served' && (
                              <button
                                type="button"
                                onClick={() => advanceOrderStatus(order.id)}
                                className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 cursor-pointer"
                              >
                                {order.status === 'New'
                                  ? 'Start Preparing'
                                  : 'Mark Served'}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {adminTab === 'tables' && (
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">
                          Table Status Overview
                        </h3>
                        <span className="text-xs text-zinc-500">
                          QR codes active per table
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {[
                          'Table 01',
                          'Table 02',
                          'Table 03',
                          'Table 04',
                          'Table 05',
                          'Table 06',
                          'Table 07',
                          'Table 09',
                        ].map((table) => {
                          const hasAlert = waiterCalls.includes(table)
                          const activeOrder = orders.find(
                            (o) => o.table === table && o.status !== 'Served',
                          )
                          return (
                            <div
                              key={table}
                              className={`rounded-2xl border p-3.5 ${
                                hasAlert
                                  ? 'border-orange-300 bg-orange-50/70'
                                  : activeOrder
                                    ? 'border-emerald-200 bg-emerald-50/40'
                                    : 'border-zinc-200 bg-zinc-50/50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="tabular text-xs font-bold text-zinc-900">
                                  {table}
                                </span>
                                <QrCode className="h-3.5 w-3.5 text-zinc-400" />
                              </div>
                              <p
                                className={`mt-2 text-[11px] font-semibold ${
                                  hasAlert
                                    ? 'text-orange-700'
                                    : activeOrder
                                      ? 'text-emerald-700'
                                      : 'text-zinc-500'
                                }`}
                              >
                                {hasAlert
                                  ? 'Waiter Requested'
                                  : activeOrder
                                    ? `${activeOrder.status} (${activeOrder.id})`
                                    : 'Available'}
                              </p>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {adminTab === 'menu' && (
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">
                          Menu Availability Control
                        </h3>
                        <span className="text-xs text-zinc-500">
                          Toggle items to update the guest menu live
                        </span>
                      </div>
                      <div className="divide-y divide-zinc-100 rounded-2xl border border-zinc-200">
                        {menuItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between px-4 py-3"
                          >
                            <div>
                              <p className="text-xs font-semibold text-zinc-900">
                                {item.name}
                              </p>
                              <p className="tabular text-[11px] text-zinc-500">
                                {item.category} · ${item.price.toFixed(2)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleMenuAvailability(item.id)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                                item.available
                                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100'
                                  : 'bg-zinc-100 text-zinc-600 ring-1 ring-zinc-200 hover:bg-zinc-200'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  item.available ? 'bg-emerald-500' : 'bg-zinc-400'
                                }`}
                              />
                              {item.available ? 'Available' : 'Paused'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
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
