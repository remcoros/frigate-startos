import assert from 'node:assert/strict'
import {
  mkdtemp,
  mkdir,
  readFile,
  readdir,
  rm,
  writeFile,
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, beforeEach, mock, test } from 'node:test'
import { T } from '@start9labs/start-sdk'
import type { ElectrumBackend } from '../startos/electrumBackend'
import { sdk } from '../startos/sdk'

const effects = {
  eventId: 'test',
  isInContext: true,
  onLeaveContext: () => () => {},
  getInstalledPackages: async () => ['fulcrum', 'electrs'],
  getOsIp: async () => '10.0.3.1',
} as unknown as T.Effects

const bindings = {
  fulcrum: 'startos.internal:49159',
  electrs: 'startos.internal:49160',
}
const readAddress = async (backend: ElectrumBackend) => bindings[backend]

let dir: string
let config: typeof import('../startos/fileModels/config.toml').config
let store: typeof import('../startos/fileModels/store.json').store
let ensureStore: typeof import('../startos/fileModels/store.json').ensureStore
let setConfig: typeof import('../startos/actions/config').setConfig

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'frigate-settings-test-'))
  mock.method(sdk.volumes.main, 'subpath', (file: string) => join(dir, file))
  const configModule: typeof import('../startos/fileModels/config.toml') = require('../startos/fileModels/config.toml')
  const storeModule: typeof import('../startos/fileModels/store.json') = require('../startos/fileModels/store.json')
  const actionsModule: typeof import('../startos/actions/config') = require('../startos/actions/config')
  config = configModule.config
  store = storeModule.store
  ensureStore = storeModule.ensureStore
  setConfig = actionsModule.setConfig
})

beforeEach(async () => {
  for (const name of await readdir(dir)) {
    await rm(join(dir, name), { recursive: true })
  }
})

after(async () => {
  mock.restoreAll()
  if (dir) await rm(dir, { recursive: true, force: true })
})

const writeStore = (body: string) => writeFile(join(dir, 'store.json'), body)
const writeConfig = (body: string) => writeFile(join(dir, 'config.toml'), body)
const writeBackend = (url: string) =>
  writeConfig(`[server]\nbackendElectrumServer = "${url}"\n`)

for (const backend of ['fulcrum', 'electrs'] as const) {
  const port = bindings[backend].split(':')[1]
  const cases = [
    [
      'missing file and legacy address',
      undefined,
      `tcp://${backend}.startos:50001`,
    ],
    ['malformed JSON and modern address', '{', `tcp://${bindings[backend]}`],
    [
      'missing field and numeric address',
      '{"keep":true}',
      `tcp://10.0.3.1:${port}`,
    ],
    [
      'invalid field and legacy address',
      '{"electrumServer":"other","keep":true}',
      `tcp://${backend}.startos:50001`,
    ],
  ] as const

  for (const [label, raw, url] of cases) {
    test(`recovers ${backend} from ${label}`, async () => {
      await writeBackend(url)
      if (raw !== undefined) await writeStore(raw)
      await ensureStore(effects, readAddress)
      const current = await store.read().once()
      assert.equal(current?.electrumServer, backend)
      if (raw?.includes('"keep"')) assert.equal(current?.keep, true)
      if (raw === '{') {
        const [copy] = (await readdir(dir)).filter((file) =>
          file.startsWith('store.json.unparseable-'),
        )
        assert.ok(copy)
        assert.equal(await readFile(join(dir, copy), 'utf8'), '{')
      }
    })
  }
}

test('preserves valid saved choices, including none, before looking up bindings', async () => {
  for (const electrumServer of ['none', 'fulcrum', 'electrs']) {
    await writeBackend('tcp://startos.internal:49159')
    await writeStore(JSON.stringify({ electrumServer, keep: 42 }))
    await ensureStore(effects, async () =>
      assert.fail('Unexpected binding lookup'),
    )
    assert.deepEqual(await store.read().once(), { electrumServer, keep: 42 })
  }
})

test('preserves the candidate until exactly one verified bridge binding matches', async () => {
  const saved = 'tcp://startos.internal:49160'
  await writeBackend(saved)
  await writeStore('{}')
  for (const addresses of [
    { fulcrum: null, electrs: null },
    { fulcrum: 'startos.internal:49159', electrs: null },
    { fulcrum: 'startos.internal:49160', electrs: 'startos.internal:49160' },
  ]) {
    await ensureStore(effects, async (backend) => addresses[backend])
    assert.equal((await store.read().once())?.electrumServer, undefined)
    assert.equal(
      (await config.read().once())?.server.backendElectrumServer,
      saved,
    )
  }
  await ensureStore(effects, readAddress)
  assert.equal((await store.read().once())?.electrumServer, 'electrs')
})

test('does not replace a choice saved concurrently with recovery', async () => {
  await writeBackend(`tcp://${bindings.fulcrum}`)
  await writeStore('{}')
  await ensureStore(effects, async (backend) => {
    if (backend === 'fulcrum')
      await store.merge(effects, { electrumServer: 'none' })
    return bindings[backend]
  })
  assert.equal((await store.read().once())?.electrumServer, 'none')
})

test('startup leaves an unmatched URL intact and avoids starting the daemon', async (t) => {
  const { main }: typeof import('../startos/main') = require('../startos/main')
  const saved = 'tcp://unrelated.invalid:49160'
  await writeBackend(saved)
  await writeStore('{}')
  const serviceManifest = t.mock.method(sdk, 'getServiceManifest', () => ({
    const: async () => true,
  }))
  const addresses = t.mock.method(
    sdk.host,
    'getBridgeAddress',
    (...[_effects, options]: Parameters<typeof sdk.host.getBridgeAddress>) => {
      assert.equal(options.ssl, false)
      return {
        const: async () => bindings[options.packageId as ElectrumBackend],
      }
    },
  )
  const daemon = t.mock.method(sdk.SubContainer, 'eager', async () =>
    assert.fail('Unexpected daemon start'),
  )
  await main({ effects } as Parameters<typeof main>[0])
  assert.equal(serviceManifest.mock.callCount(), 1)
  assert.equal(addresses.mock.callCount(), 2)
  assert.equal(daemon.mock.callCount(), 0)
  assert.equal(
    (await config.read().once())?.server.backendElectrumServer,
    saved,
  )
})

test('keeps the original malformed TOML and preserves a valid store selection', async () => {
  await writeConfig('[broken\n')
  await writeStore('{"electrumServer":"fulcrum","keep":true}')
  await ensureStore(effects, readAddress)
  assert.deepEqual(await store.read().once(), {
    electrumServer: 'fulcrum',
    keep: true,
  })
  const [copy] = (await readdir(dir)).filter((file) =>
    file.startsWith('config.toml.unparseable-'),
  )
  assert.ok(copy)
  assert.equal(await readFile(join(dir, copy), 'utf8'), '[broken\n')
  assert.equal((await config.read().once())?.index.startHeight, 840000)
})

test('a filesystem read failure stays visible', async () => {
  await mkdir(join(dir, 'config.toml'))
  await assert.rejects(() => ensureStore(effects, readAddress), {
    code: 'EISDIR',
  })
  assert.deepEqual(await readdir(dir), ['config.toml'])
})

for (const [startHeight, batchSize, expectedHeight, expectedBatch] of [
  [-1, 0, 840000, 300000],
  [2.5, 1.5, 840000, 300000],
  [0, 1, 0, 1],
  [709632, 50000, 709632, 50000],
]) {
  test(`prefills valid action values from start height ${startHeight} and batch ${batchSize}`, async () => {
    await writeConfig(
      `[index]\nstartHeight = ${startHeight}\n[scan]\nbatchSize = ${batchSize}\ncustom = "keep"\n`,
    )
    const form = await setConfig.getInput({ effects, prefill: null })
    const value = form.value as {
      advanced: { indexStartHeight: number; batchSize: number }
    } | null
    assert.ok(value)
    assert.equal(value.advanced.indexStartHeight, expectedHeight)
    assert.equal(value.advanced.batchSize, expectedBatch)
    await setConfig.run({ effects, input: form.value })
    assert.equal((await config.read().once())?.scan.custom, 'keep')
  })
}
