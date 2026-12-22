import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const assets = {
  branch: '618e687b4a8aa0fd.svg', calendar: '2ce0809784a8f448.svg', bell: '05a8e488ac7b5377.svg',
  emblem: '716d0b5341869814.svg', dashboard: '0fa1f489abb81a79.svg', menu: 'b04440feb57bdbe2.svg',
  orders: '38aace43108c235d.svg', inventory: 'f913255b2562e94b.svg', staff: '207d3610829487ba.svg',
  attendance: 'c8e74b17b1cf9aff.svg', payroll: '1e784b494bf686f7.svg', reports: '7625f7ac468a1412.svg',
  settings: '2fa822bd71f61f3a.svg', previous: 'ed521204652750f0.svg', next: '64348edbaac14e51.svg',
  eye: '5e623f8e410d80b2.svg', total: 'd6e386ed9faf1b56.svg', cash: '72459aa1893eec42.svg',
  commission: '8e616b1930603b81.svg', wallet: 'cee2246353448a7d.svg',
  rule: 'b3faf5e26f5ae310.svg', information: '745e923f3cb38521.svg', warning: '949d82eaf0ee8428.svg',
}
type Asset = keyof typeof assets

function Art({ name, className = '' }: { name: Asset; className?: string }) {
  const [missing, setMissing] = useState(false)
  return <span aria-hidden="true" className={`inline-grid shrink-0 place-items-center ${className}`}>
    {missing ? <span className="text-muted">◇</span> : <img src={`/assets/${assets[name]}`} alt="" onError={() => setMissing(true)} className="block max-w-none" />}
  </span>
}

const nav = [
  ['Dashboard', 'dashboard'], ['Menu', 'menu'], ['Orders', 'orders'],
  ['Inventory', 'inventory'], ['Staff', 'staff'], ['Attendance', 'attendance'],
  ['Payroll', 'payroll'], ['Reports', 'reports'], ['Settings', 'settings'],
] as const
const rider = 'Mohamed Morsy'
const branch = 'Mansoura Branch'
const shiftDate = 'Feb 15, 2026'
const captions = ['ORDER ID', 'TIME', 'STATUS', 'COLLECTED', 'DELIVERY FEE', 'COMMISSION', 'NET AMOUNT', 'ACTION']
const money = (n: number, decimals = 0) => `${n < 0 ? '-' : ''}EGP ${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`
const firstTimes = ['12:45 PM', '12:20 PM', '11:58 AM', '11:30 AM', '11:05 AM', '10:42 AM']
const orders = Array.from({ length: 100 }, (_, i) => {
  const minutes = i < 24 ? 625 - (i - 6) * 5 : 770 - ((i - 24) % 19) * 11
  const time = firstTimes[i] ?? `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${minutes < 720 ? 'AM' : 'PM'}`
  const failed = i === 2 || i === 17 || (i >= 24 && i % 11 === 0)
  const collected = failed ? 0 : i < 6 ? 125 : i === 23 ? 217 : i < 24 ? 213 : 135 + (i % 5) * 15
  const fee = failed ? 0 : i < 6 ? 125 : 25
  const commission = failed ? 0 : i < 6 || i >= 24 ? -25 : 0
  return { id: `#ORD-${9925 - i}`, time, failed, collected, fee, commission, net: collected + fee + commission, current: i < 24 }
})
type Order = (typeof orders)[number]
const shiftOrders = orders.filter((order) => order.current)
const delivered = shiftOrders.filter((order) => !order.failed).length
const collected = shiftOrders.reduce((sum, order) => sum + order.collected, 0)
const commissionCredit = 75
const commission = shiftOrders.reduce((sum, order) => sum + order.commission, commissionCredit)
const expected = collected + commission
const pageSize = 6
const lastPage = Math.ceil(orders.length / pageSize)

type Panel = { kind: 'settlement' } | { kind: 'order'; order: Order } | { kind: 'section'; title: string }
type Settlement = { cash: number; variance: number }
const bold = 'font-(family-name:--font-bold) font-bold'
const semi = 'font-(family-name:--font-semibold) font-semibold'
const medium = 'font-(family-name:--font-medium) font-medium'
const modalButton = `min-h-11 rounded-lg px-4 text-sm ${semi}`
const secondaryButton = `${modalButton} border border-line bg-white hover:bg-soft`

function Sidebar({ open }: { open: (title: string) => void }) {
  return <aside className="border-b border-divider bg-white px-2.5 py-3 min-[760px]:border-r min-[760px]:border-b-0 min-[960px]:py-5">
    <div className="flex h-[3.4375rem] items-start gap-[.6875rem]">
      <Art name="emblem" className="scaled-icon h-[2.68015rem] w-[2.4816rem]" />
      <div className="min-[760px]:max-[959px]:sr-only" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        <p className="h-[1.4375rem] font-['Fraunces:Bold'] text-2xl leading-[1.625rem] font-bold tracking-[-.0875rem]">Crinckles</p>
        <p className="font-['Fraunces:SemiBold'] text-[.5rem] leading-[1.125rem] font-semibold tracking-[.0125rem] text-muted">R E S T A U R A N T</p>
      </div>
    </div>
    <nav aria-label="Main navigation" className="flex flex-wrap gap-1 min-[760px]:flex-col min-[960px]:gap-2">
      {nav.map(([label, icon]) => <button key={label} type="button" title={label} aria-label={label}
        aria-current={label === 'Orders' ? 'page' : undefined}
        onClick={() => open(label)} className={`flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-3.5 rounded-md px-2 hover:bg-soft min-[960px]:min-h-0 min-[960px]:justify-start min-[960px]:p-3 ${label === 'Orders' ? 'text-link' : 'text-[#6b7480]'}`}>
        <Art name={icon} className="scaled-icon size-6" />
        <span className="hidden text-base leading-[1.2] min-[960px]:inline">{label}</span>
      </button>)}
    </nav>
  </aside>
}

function TopBar({ open }: { open: (title: string) => void }) {
  return <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-divider bg-white px-4 py-2 min-[960px]:h-[6.25rem] min-[960px]:flex-nowrap min-[960px]:px-7">
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <p className={`${bold} text-2xl leading-tight text-[#16203e]`}>Dispatch Management</p>
      <span className="hidden h-6 w-px bg-[#d9e0eb] min-[960px]:block" />
      <button onClick={() => open(branch)} className={`flex min-h-9 cursor-pointer items-center gap-2 rounded-[.625rem] bg-[#f6f9fc] px-3 text-sm text-[#293d63] hover:bg-soft ${medium}`}>
        <Art name="branch" className="scaled-icon size-[1.125rem]" />{branch}
      </button>
    </div>
    <div className="flex items-center gap-3">
      <time dateTime="2026-02-15" className={`flex min-h-10 items-center gap-2 rounded-[.625rem] border border-[#d9e0eb] px-3 text-sm whitespace-nowrap text-[#293d63] ${medium}`}>
        <Art name="calendar" className="scaled-icon size-4" />{shiftDate}
      </time>
      <button aria-label="Notifications" onClick={() => open('Notifications')} className="grid size-10 cursor-pointer place-items-center rounded-[.625rem] hover:bg-soft">
        <Art name="bell" className="scaled-icon size-10" />
      </button>
      <span className="h-8 w-px bg-[#d9e0eb]" />
      <button aria-label={`${rider}, Branch Manager`} onClick={() => open(rider)} className="flex cursor-pointer items-center gap-2.5 rounded-md text-left hover:bg-soft">
        <span className={`grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f0ff] text-sm text-[#007eff] ${semi}`}>MM</span>
        <span className="hidden flex-col gap-0.5 whitespace-nowrap min-[420px]:flex">
          <span className={`text-sm leading-none text-[#16203e] ${semi}`}>{rider}</span>
          <span className="text-xs leading-tight text-[#6b7480]">Branch Manager</span>
        </span>
      </button>
    </div>
  </header>
}

function Metrics() {
  const cards: { label: string; icon: Asset; value: string | number; note?: string }[] = [
    { label: 'Total orders', icon: 'total', value: shiftOrders.length, note: `${delivered} Delivered / ${shiftOrders.length - delivered} Failed` },
    { label: 'Total Cash Collected', icon: 'cash', value: money(collected) },
    { label: 'Commission', icon: 'commission', value: money(commission) },
    { label: 'Net amount', icon: 'wallet', value: money(expected), note: 'After commission deduction' },
  ]
  return <section aria-label="Shift summary" className={`grid grid-cols-2 gap-3 min-[960px]:mr-[.25rem] min-[960px]:grid-cols-4 min-[960px]:gap-[1.375rem] ${semi}`}>
    {cards.map(({ label, icon, value, note }, index) => <article key={label} className="min-w-0 rounded-[.875rem] border border-line bg-white p-[.9375rem] min-[960px]:min-h-40">
      <h2 className="flex min-h-6 items-center gap-2 text-base leading-[1.304] font-semibold text-muted">
        <Art name={icon} className="scaled-icon size-6" />{label}
      </h2>
      <p className={`mt-4 text-2xl leading-[1.5] ${index === 2 ? 'text-danger' : ''}`}>{value}</p>
      {note && <p className={`text-base leading-[1.304] text-muted ${index === 0 ? '-mt-0.5' : 'mt-1.5'}`}>{note}</p>}
      {index === 0 && <p className="mt-2 text-base leading-[1.304] text-success">Success Rate: {Math.floor(delivered / shiftOrders.length * 1000) / 10}%</p>}
    </article>)}
  </section>
}

function Status({ order }: { order: Order }) {
  return <span className={`inline-block rounded-full px-1.5 py-1 leading-none ${order.failed ? 'min-w-[4.875rem] bg-[#fdecec] pr-2 text-right text-danger' : 'bg-[#eaf7ef] text-success'}`}>
    {order.failed ? 'Failed' : 'Delivered'}
  </span>
}

function OrderTable({ page, selectPage, view }: { page: number; selectPage: (page: number) => void; view: (order: Order) => void }) {
  const offset = (page - 1) * pageSize
  const visible = orders.slice(offset, offset + pageSize)
  const firstPage = Math.min(Math.max(page - 1, 1), lastPage - 2)
  const columns = ['15%', '13%', '15%', '12%', '13%', '12%', '12%', '8%']
  return <section aria-label="Order history" className="overflow-hidden rounded-[.875rem] border border-line bg-white">
    <table className="grid w-full text-base min-[760px]:table min-[760px]:table-fixed">
      <colgroup className="hidden min-[760px]:table-column-group">{columns.map((width, index) => <col key={index} style={{ width }} />)}</colgroup>
      <thead className="sr-only bg-soft min-[760px]:not-sr-only min-[760px]:table-header-group">
        <tr>{captions.map((label, index) => <th key={label} scope="col" className={`h-[5.25rem] px-1 text-center text-sm text-muted ${semi} ${index === 0 ? 'min-[960px]:pl-[1.625rem] min-[960px]:text-left' : ''}`}>{label}</th>)}</tr>
      </thead>
      <tbody className="grid min-[760px]:table-row-group">
        {visible.map((order) => {
          const fields = [
            order.id, <time className="inline-grid min-h-8 place-items-center rounded-lg bg-soft px-2.5 whitespace-nowrap">{order.time}</time>, <Status order={order} />,
            money(order.collected), money(order.fee), money(order.commission), money(order.net),
            <button onClick={() => view(order)} aria-label={`View order ${order.id}`} className="inline-grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-lg hover:bg-[#e5edfc]"><Art name="eye" className="scaled-icon size-6" /></button>,
          ]
          return <tr key={order.id} className={`grid grid-cols-2 gap-x-3 gap-y-2 border-b border-line p-3 even:bg-canvas min-[760px]:table-row min-[760px]:h-20 ${medium}`}>
            {fields.map((field, index) => <td key={captions[index]} className={`flex items-center justify-between gap-x-1 text-sm min-[760px]:table-cell min-[760px]:px-0.5 min-[760px]:text-center min-[760px]:text-base ${index === 0 ? 'min-[960px]:pl-[.9375rem] min-[960px]:text-left' : ''} ${index > 2 && index < 6 ? 'text-muted' : ''} ${index === 6 ? semi : ''}`}>
              <span className="text-xs text-muted min-[760px]:hidden">{captions[index]}</span>{field}
            </td>)}
          </tr>
        })}
      </tbody>
    </table>
    <div className="flex min-h-[6rem] flex-wrap items-start justify-between gap-x-3 gap-y-1 px-4 py-3 min-[960px]:px-[2.375rem] min-[960px]:pt-[1.25rem]">
      <p aria-live="polite" className="self-start pt-[.625rem] font-['Poppins:Regular'] text-base text-muted"><span className="font-regular">Showing {offset + 1}-{offset + visible.length} from {orders.length} data</span></p>
      <nav aria-label="Order pages" className="flex items-center">
        <button aria-label="Previous page" disabled={page === 1} onClick={() => selectPage(page - 1)} className="grid size-11 cursor-pointer place-items-center rounded-lg enabled:hover:bg-soft disabled:cursor-default min-[960px]:size-9"><Art name="previous" className="scaled-icon size-8 rotate-90" /></button>
        {[firstPage, firstPage + 1, firstPage + 2].map(number => <button key={number} onClick={() => selectPage(number)} aria-label={`Page ${number}`} aria-current={number === page ? 'page' : undefined} className="grid size-11 cursor-pointer place-items-center rounded-lg text-lg text-link hover:bg-soft min-[960px]:size-10">
          <span className={`grid h-[1.6875rem] min-w-7 place-items-center rounded-lg leading-none ${number === page ? 'bg-link text-white' : 'bg-[#f0f8fb33]'}`}>{number}</span>
        </button>)}
        <button aria-label="Next page" disabled={page === lastPage} onClick={() => selectPage(page + 1)} className="grid size-11 cursor-pointer place-items-center rounded-lg enabled:hover:bg-soft disabled:cursor-default min-[960px]:size-9"><Art name="next" className="scaled-icon size-8 -rotate-90" /></button>
      </nav>
    </div>
  </section>
}

function Dialog({ title, subtitle, close, children }: { title: string; subtitle?: ReactNode; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); close() }}
    className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(33.125rem,calc(100%-2rem))] overflow-x-hidden overflow-y-auto rounded-2xl border border-line bg-white text-ink backdrop:bg-[#172b4d]/35">
    <header className="relative bg-soft px-6 pt-[1.375rem] pb-3.5">
      <h2 id="dialog-title" className={`text-2xl leading-tight ${bold}`}>{title}</h2>
      {subtitle && <p className="mt-[.1875rem] text-base leading-tight text-muted">{subtitle}</p>}
      <Art name="rule" className="scaled-icon absolute bottom-0 left-0 h-px w-full overflow-hidden" />
    </header>
    {children}
  </dialog>
}

function SettlementForm({ close, submit }: { close: () => void; submit: (settlement: Settlement) => void }) {
  const [raw, setRaw] = useState('')
  const valid = /^\d+(?:\.\d{0,2})?$/.test(raw.trim()) && Number.isFinite(Number(raw))
  const variance = Math.round((Number(raw) - expected) * 100) / 100
  const [tried, setTried] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!valid) { setTried(true); input.current?.focus(); return }
    submit({ cash: Number(raw), variance })
  }
  return <Dialog title="Close Shift & Settle Finances" subtitle={<>Settlement for <strong>{rider}</strong></>} close={close}>
    <form noValidate onSubmit={confirm}>
      <div className="px-6 pt-4 pb-2.5">
        <div className="grid grid-cols-3 gap-[.4375rem]">
          {[['Orders', shiftOrders.length], ['Collected', money(collected, 2)], ['Net to Submit', money(expected, 2)]].map(([label, value], index) => <div key={label} className={`min-w-0 rounded-lg border border-line px-1 pt-[.4375rem] pb-2.5 text-center ${index === 2 ? 'bg-soft' : 'bg-canvas'}`}>
            <p className={`text-base leading-tight text-muted ${medium}`}>{label}</p>
            <p className={`mt-1 text-[clamp(12px,1.25rem,20px)] leading-tight [overflow-wrap:anywhere] font-(family-name:--font-black) font-black ${index === 2 ? 'text-primary' : ''}`}>{value}</p>
          </div>)}
        </div>
        <label htmlFor="cash" className={`mt-4 block text-base leading-tight ${medium}`}>Actual Cash Received</label>
        <div className={`mt-[.3125rem] flex min-h-11 items-center gap-2 rounded-lg border bg-canvas px-2.5 text-sm ${medium} ${tried && !valid ? 'border-danger' : 'border-line'}`}>
          <input ref={input} autoFocus id="cash" type="text" inputMode="decimal" value={raw} onChange={(event) => setRaw(event.target.value)} placeholder="EGP 0.00"
            aria-invalid={tried && !valid} aria-describedby="cash-help cash-variance" className="min-h-10 min-w-0 flex-1 rounded-sm placeholder:text-ink" />
          <span className="text-muted">EGP</span>
        </div>
        <p id="cash-help" className={`mt-0.5 flex items-center gap-1.5 text-xs text-muted ${medium}`}><Art name="information" className="scaled-icon size-5" />Enter the physical cash amount received to check for variance</p>
        <p id="cash-variance" aria-live="polite" className={`${raw === '' && !tried ? 'sr-only' : 'mt-2'} text-sm ${semi} ${valid && !variance ? 'text-success' : 'text-danger'}`}>
          {valid ? variance === 0 ? 'Cash matches the expected amount.' : `${variance < 0 ? 'Cash shortage' : 'Cash overage'}: ${money(Math.abs(variance), 2)}` : tried || raw !== '' ? 'Enter a non-negative amount with up to two decimal places.' : ''}
        </p>
        <div className="mt-4 flex min-h-12 items-center gap-2 rounded-lg border-l-4 border-danger bg-canvas px-2.5 py-2 text-sm leading-4 text-danger">
          <Art name="warning" className="scaled-icon h-4 w-[1.125rem]" />
          <p>Closing the shift will <strong>lock all records</strong> for this period and cannot be undone. Please verify all amounts.</p>
        </div>
      </div>
      <footer className="flex flex-wrap justify-end gap-3 border-t border-line bg-canvas px-6 py-5">
        <button type="button" onClick={close} className={`cursor-pointer ${secondaryButton}`}>Cancel</button>
        <button type="submit" className={`${modalButton} min-w-32 cursor-pointer bg-danger text-white hover:bg-[#951d14] min-[420px]:min-w-40`}>Close shift</button>
      </footer>
    </form>
  </Dialog>
}

function DetailDialog({ panel, close, settlement }: { panel: Exclude<Panel, { kind: 'settlement' }>; close: () => void; settlement: Settlement | null }) {
  const fields = panel.kind === 'order' ? [
    ['Time', panel.order.time], ['Status', <Status order={panel.order} />], ['Collected', money(panel.order.collected)],
    ['Delivery fee', money(panel.order.fee)], ['Commission', money(panel.order.commission)], ['Net amount', money(panel.order.net)],
  ] : []
  return <Dialog title={panel.kind === 'order' ? `Order ${panel.order.id}` : panel.title} close={close}>
    <div className="px-6 py-5">
      {panel.kind === 'order' ? <dl className="grid grid-cols-2 gap-4">{fields.map(([label, value]) => <div key={String(label)}><dt className="text-sm text-muted">{label}</dt><dd className={`mt-1 text-base ${semi}`}>{value}</dd></div>)}</dl>
        : panel.title === 'Notifications' ? <p>{settlement ? 'This shift was closed in this preview.' : 'No new notifications for this shift.'}</p>
        : panel.title === rider ? <p>Branch Manager · {branch}</p>
        : panel.title === branch ? <p>{branch} is the branch for this shift.</p>
        : panel.title === 'Orders' ? <p>You’re viewing the dispatch order history for {branch}. Use the page controls or select an order to view its details.</p>
        : <p>This preview covers rider settlement. The {panel.title.toLowerCase()} screen isn’t included in the reference.</p>}
    </div>
    <footer className="flex justify-end border-t border-line bg-canvas px-6 py-4"><button autoFocus onClick={close} className={`cursor-pointer ${secondaryButton}`}>Done</button></footer>
  </Dialog>
}

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const [page, setPage] = useState(1)
  const [settlement, setSettlement] = useState<Settlement | null>(null)
  const confirmation = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (settlement) confirmation.current?.focus()
  }, [settlement])
  const close = () => setPanel(null)
  const section = (title: string) => setPanel({ kind: 'section', title })
  return <div className="grid min-h-dvh min-[760px]:grid-cols-[4rem_minmax(0,1fr)] min-[960px]:grid-cols-[11.8125rem_minmax(0,1fr)]">
    <Sidebar open={section} />
    <div className="min-w-0">
      <TopBar open={section} />
      <main className="px-3 pt-4 pb-10 min-[960px]:pr-[4.5625rem] min-[960px]:pl-[1.1875rem] min-[960px]:pt-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <nav aria-label="Breadcrumb" className={`mb-4 text-base leading-[.875rem] text-[#5b5555] ${medium}`}>
              <button onClick={() => section('Dashboard')} className="cursor-pointer hover:underline">Home</button> / <button onClick={() => section('Orders')} className="cursor-pointer hover:underline">Orders</button> / <span aria-current="page" className="text-link">Dispatch</span>
            </nav>
            <h1 className={`text-[1.875rem] leading-[2.25rem] ${bold}`}>Rider Shift &amp; Settlement</h1>
            <p className="mt-1 text-xs leading-4 text-muted">Review shift performance and settle finances for <strong>{rider}</strong></p>
          </div>
          <button onClick={() => setPanel({ kind: 'settlement' })} disabled={!!settlement} className={`flex min-h-11 w-[11.25rem] items-center justify-center rounded-lg bg-primary px-3 text-xl leading-[.875rem] text-white enabled:cursor-pointer enabled:hover:bg-[#1d4cd5] disabled:bg-[#eaf7ef] disabled:text-success ${medium}`}>
            {settlement ? 'Shift Closed' : 'Close Shift'}
          </button>
        </div>
        {settlement && <p ref={confirmation} tabIndex={-1} role="status" className="mb-4 rounded-lg border border-[#bbdec7] bg-[#eaf7ef] px-4 py-3 text-sm text-success">
          Shift closed in this preview. Cash received: {money(settlement.cash, 2)}. {settlement.variance ? `Cash ${settlement.variance < 0 ? 'shortage' : 'overage'}: ${money(Math.abs(settlement.variance), 2)}.` : 'No cash variance.'} No records are saved.
        </p>}
        <Metrics />
        <div className="mt-[1.5625rem]"><OrderTable page={page} selectPage={setPage} view={(order) => setPanel({ kind: 'order', order })} /></div>
      </main>
    </div>
    {panel?.kind === 'settlement' && <SettlementForm close={close} submit={(value) => { setSettlement(value); close() }} />}
    {panel && panel.kind !== 'settlement' && <DetailDialog panel={panel} close={close} settlement={settlement} />}
  </div>
}
