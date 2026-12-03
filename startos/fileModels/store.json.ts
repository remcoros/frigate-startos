import { FileHelper, T, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import {
  config,
  ElectrumServerType,
  legacyElectrumServerByUrl,
} from './config.toml'

const shape = z.looseObject({
  electrumServer: z
    .union([z.literal('fulcrum'), z.literal('electrs'), z.literal('none')])
    .catch('none'),
})

export const store = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/store.json' },
  shape,
)

export async function ensureStore(effects: T.Effects) {
  if (await store.read().once()) return
  const existingBackend = (await config.read().once())?.server
    .backendElectrumServer
  const electrumServer: ElectrumServerType = existingBackend
    ? (legacyElectrumServerByUrl[existingBackend] ?? 'none')
    : 'none'
  await store.write(effects, { electrumServer })
}
