import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const FRIGATE_VERSION = '1.6.2'

export const current = VersionInfo.of({
  version: '1.6.2:1',
  releaseNotes: {
    en_US: 'Frigate uses the correct port for Fulcrum or Electrs.',
    es_ES: 'Frigate selecciona el puerto correcto de Fulcrum o Electrs.',
    de_DE: 'Frigate verwendet den richtigen Port für Fulcrum oder Electrs.',
    pl_PL: 'Frigate używa właściwego portu Fulcrum lub Electrs.',
    fr_FR: 'Frigate utilise le bon port pour Fulcrum ou Electrs.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
