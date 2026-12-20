import { T } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit } from '../backups'
import { dependencies } from '../dependencies'
import { setConfig } from '../actions/config'
import { ensureStore, store } from '../fileModels/store.json'
import { i18n } from '../i18n'

type InitKind = 'install' | 'update' | 'restore' | null

async function setupConfig(effects: T.Effects, kind: InitKind) {
  await ensureStore(effects)
  const selection = await store.read((value) => value.electrumServer).once()

  if (kind === 'install') {
    await sdk.action.createOwnTask(effects, setConfig, 'critical', {
      reason: i18n('Configure Frigate settings'),
    })
  } else if (selection == null) {
    await sdk.action.createOwnTask(effects, setConfig, 'critical', {
      reason: i18n('Open Configure Frigate to select your Electrum backend'),
    })
  }
}

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  setInterfaces,
  actions,
  // Must precede dependencies, which cannot read a malformed store.json.
  setupConfig,
  dependencies,
)

export const uninit = sdk.setupUninit(versionGraph)
