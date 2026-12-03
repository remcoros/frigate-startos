import { setupManifest, T } from '@start9labs/start-sdk'
import { FRIGATE_VERSION } from '../versions'
import { long, short } from './i18n'

// `remcoros/frigate-docker` is contributor-built, so its tags are not immutable:
// the digest is what selects the image, and the tag rides along only to keep
// this readable. Both must be re-resolved together on a bump — see UPDATING.md.
const defaultSource = {
  dockerTag: `ghcr.io/remcoros/frigate-docker:${FRIGATE_VERSION}@sha256:86dbc41d647f087b0c06e3a51855d3ad1741ee8846ef7d4905330ef7e34bc4bf`,
}

const rocmSource = {
  dockerTag: `ghcr.io/remcoros/frigate-docker:${FRIGATE_VERSION}-rocm@sha256:425d47742aba89e1d0b1c5e922f24a5f7e719672aaa8751425bcb9eeeb68ad3d`,
}

const images = {
  generic: {
    source: defaultSource,
    arch: ['x86_64', 'aarch64'],
    emulateMissing: false,
  },
  nvidia: {
    source: defaultSource,
    arch: ['x86_64'],
    nvidiaContainer: true,
    emulateMissing: false,
  },
  amd: {
    source: rocmSource,
    arch: ['x86_64'],
    emulateMissing: false,
  },
} satisfies Record<string, T.SDKManifest['images'][string]>

type Variant = keyof typeof images

const deviceRequirements: Record<Variant, T.DeviceFilter[]> = {
  generic: [],
  nvidia: [
    {
      class: 'display',
      product: null,
      vendor: null,
      driver: 'nvidia',
      description: 'An NVIDIA GPU',
    },
  ],
  amd: [
    {
      class: 'display',
      product: null,
      vendor: null,
      driver: 'amdgpu',
      description: 'An AMD GPU supported by ROCm',
    },
  ],
}

const isVariant = (value: string): value is Variant => value in images

const variant = process.env.VARIANT ?? 'generic'
if (!isVariant(variant))
  throw new Error(
    `unknown VARIANT '${variant}': expected one of ${Object.keys(images).join(', ')}`,
  )

export const manifest = setupManifest({
  id: 'frigate',
  title: 'Frigate Electrum Server',
  license: 'Apache-2.0',
  packageRepo: 'https://github.com/Start9-Community/frigate-startos',
  upstreamRepo: 'https://github.com/sparrowwallet/frigate',
  marketingUrl: 'https://github.com/sparrowwallet/frigate',
  donationUrl: 'https://sparrowwallet.com/donate/',
  description: { short, long },
  volumes: ['main'],
  images: { main: images[variant] },
  hardwareAcceleration: true,
  hardwareRequirements: {
    device: deviceRequirements[variant],
  },
})
