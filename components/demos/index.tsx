import type { Demo } from '@/lib/models'
import Radio from './Radio'
import { PaymentDemo, Requests, Fleet } from './Projects'
import { Responsive, Identity, Editor, Artwork } from './Design'
import { Apps, Release, Live, Track, Cloud, Network } from './Studio'
import { Reader, Gallery, Finance, Ministry } from './Studies'

const registry: Record<Demo, React.ComponentType<{ compact?: boolean }>> = {
  radio: () => <Radio extended />,
  payment: PaymentDemo,
  requests: Requests,
  fleet: Fleet,
  responsive: Responsive,
  identity: Identity,
  editor: Editor,
  artwork: Artwork,
  apps: Apps,
  release: Release,
  live: Live,
  track: Track,
  cloud: Cloud,
  network: Network,
  reader: Reader,
  gallery: Gallery,
  finance: Finance,
  ministry: Ministry,
}
export default function DemoStage({ demo, compact = false }: { demo: Demo; compact?: boolean }) {
  const Interaction = registry[demo]
  return (
    <div className={'stage stage-' + demo}>
      <Interaction compact={compact} />
    </div>
  )
}
