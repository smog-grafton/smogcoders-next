export type Channel = { level: number; connected: boolean; sound: boolean }
export const quiet: Channel = { level: 0, connected: true, sound: false }
export function mixer(state: Channel, action: number | 'switch' | 'encoder' | 'sound' | 'silence'): Channel {
  if (typeof action === 'number') return { ...state, level: Math.min(100, Math.max(0, action)) }
  if (action === 'encoder') return { ...state, connected: !state.connected }
  if (action === 'silence') return { ...state, sound: false }
  if (action === 'sound') return { ...state, sound: !state.sound }
  return { ...state, level: state.level ? 0 : 78 }
}
export const isLive = (state: Channel) => state.level > 0 && state.connected
export type Payment = {
  status: 'ready' | 'pending' | 'failed' | 'paid'
  entitlements: 0 | 1
  duplicates: number
}
export const unpaid: Payment = { status: 'ready', entitlements: 0, duplicates: 0 }
export function payment(state: Payment, event: 'start' | 'fail' | 'confirm' | 'reset'): Payment {
  if (event === 'reset') return unpaid
  if (event === 'confirm' && state.entitlements) return { ...state, duplicates: state.duplicates + 1 }
  if (event === 'start' && !state.entitlements) return { ...state, status: 'pending' }
  if (state.status !== 'pending') return state
  if (event === 'fail') return { ...state, status: 'failed' }
  if (event === 'confirm') return { ...state, status: 'paid', entitlements: 1 }
  return state
}
export type SongRequest = { song: string; accepted: boolean }
export function requests(
  list: SongRequest[],
  event: { song: string; action: 'send' | 'accept' },
): SongRequest[] {
  if (event.action === 'send')
    return list.some((s) => s.song === event.song) ? list : [...list, { song: event.song, accepted: false }]
  return list.map((s) => (s.song === event.song ? { ...s, accepted: true } : s))
}
export type Shot = { scene: number; caption: string }
export type Switcher = { preview: Shot; programme: Shot }
export const firstShot: Switcher = {
  preview: { scene: 1, caption: 'The evening set' },
  programme: { scene: 0, caption: 'Kampala Sessions' },
}
export function switcher(state: Switcher, event: Partial<Shot> | 'cut'): Switcher {
  return event === 'cut'
    ? { programme: state.preview, preview: state.programme }
    : { ...state, preview: { ...state.preview, ...event } }
}
export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export type Vehicle = 'Boda' | 'Car'
const week: Record<Vehicle, [Array<number | null>, number[]]> = {
  Boda: [
    [15000, 18000, 15000, 0, 20000, 18000, null],
    [0, 0, 6000, 0, 0, 2000, 0],
  ],
  Car: [
    [65000, 70000, null, 75000, 60000, 0, 80000],
    [0, 24000, 0, 0, 0, 9000, 0],
  ],
}
export function statement(vehicle: Vehicle, day = -1) {
  const [incomes, costs] = week[vehicle]
  const selected = incomes.filter((_, i) => day === -1 || i === day)
  const received = selected.reduce<number>((sum, n) => sum + (n ?? 0), 0)
  const maintenance = costs.reduce((sum, n, i) => (day === -1 || day === i ? sum + n : sum), 0)
  return { received, maintenance, balance: received - maintenance, missing: selected.includes(null), incomes }
}
