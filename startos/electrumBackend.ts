import { T } from '@start9labs/start-sdk'
import {
  electrumHostId as electrsHostId,
  port as electrsPort,
} from 'electrs-startos/startos/utils'
import {
  mainHostId as fulcrumHostId,
  electrumPort as fulcrumPort,
} from 'fulcrum-startos/startos/utils'
import { sdk } from './sdk'

const bindings = {
  fulcrum: { hostId: fulcrumHostId, internalPort: fulcrumPort },
  electrs: { hostId: electrsHostId, internalPort: electrsPort },
}

export type ElectrumBackend = keyof typeof bindings
export type ElectrumServerType = ElectrumBackend | 'none'

export function getElectrumBridgeAddress(
  effects: T.Effects,
  backend: ElectrumBackend,
) {
  return sdk.host.getBridgeAddress(effects, {
    packageId: backend,
    ...bindings[backend],
    ssl: false,
  })
}

export async function recoverElectrumBackend(
  effects: T.Effects,
  savedUrl: string | undefined,
  readAddress: (backend: ElectrumBackend) => Promise<string | null>,
): Promise<ElectrumServerType | undefined> {
  if (!savedUrl) return 'none'
  if (savedUrl === 'tcp://fulcrum.startos:50001') return 'fulcrum'
  if (savedUrl === 'tcp://electrs.startos:50001') return 'electrs'

  const bridgeIp = await sdk.getOsIp(effects)
  const backends = ['fulcrum', 'electrs'] as const
  const matches = await Promise.all(
    backends.map(async (backend) => {
      const address = await readAddress(backend)
      if (!address) return undefined

      // SDK 4 wrote the numeric gateway. SDK 5 writes startos.internal.
      const url = `tcp://${address}`
      const numericUrl = url.replace(
        /^tcp:\/\/startos\.internal:/,
        `tcp://${bridgeIp}:`,
      )
      return savedUrl === url || savedUrl === numericUrl ? backend : undefined
    }),
  )
  const [first, second] = matches.filter((backend) => backend !== undefined)
  return second ? undefined : first
}
