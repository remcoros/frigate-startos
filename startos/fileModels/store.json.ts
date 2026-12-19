import { FileHelper, T, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import {
  ElectrumBackend,
  ElectrumServerType,
  getElectrumBridgeAddress,
  recoverElectrumBackend,
} from '../electrumBackend'
import { config } from './config.toml'

const shape = (fallback?: ElectrumServerType) =>
  z.looseObject({
    electrumServer: z
      .enum(['fulcrum', 'electrs', 'none'])
      .optional()
      .catch(undefined)
      .transform((backend) => backend ?? fallback),
  })

const storePath = { base: sdk.volumes.main, subpath: '/store.json' }
export const store = FileHelper.json(storePath, shape())

export async function ensureStore(
  effects: T.Effects,
  readAddress: (backend: ElectrumBackend) => Promise<string | null> = (
    backend,
  ) => getElectrumBridgeAddress(effects, backend).once(),
) {
  await config.merge(effects, {})
  await store.merge(effects, {})
  if ((await store.read().once())?.electrumServer !== undefined) return

  const savedUrl = (await config.read().once())?.server.backendElectrumServer
  const recovered = await recoverElectrumBackend(effects, savedUrl, readAddress)
  if (recovered === undefined) return

  // Apply the fallback under the file lock so a concurrent valid choice wins.
  await FileHelper.json(storePath, shape(recovered)).merge(effects, {})
}
