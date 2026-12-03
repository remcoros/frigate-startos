import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const FRIGATE_VERSION = '1.6.2'

export const current = VersionInfo.of({
  version: '1.6.2:0',
  releaseNotes: {
    en_US: `- Update to [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), with fairer historical Silent Payments scans and fixes for indexing, reorgs, and wallet notifications.
- If you previously scanned a wallet on a GPU, run a new scan from the wallet to find payments that the earlier scan may have missed.`,
    es_ES: `- Actualización a [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), con un reparto más equitativo de los escaneos históricos de Silent Payments y correcciones en la indexación, las reorganizaciones y las notificaciones a las carteras.
- Si antes escaneaste una cartera con una GPU, inicia otro escaneo desde la cartera para encontrar pagos que el anterior pudo omitir.`,
    de_DE: `- Aktualisierung auf [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2) mit fairerer Verteilung historischer Silent-Payments-Scans und Korrekturen bei Indexierung, Reorganisationen und Wallet-Benachrichtigungen.
- Wenn du eine Wallet zuvor mit einer GPU gescannt hast, starte in der Wallet einen neuen Scan, um möglicherweise übersehene Zahlungen zu finden.`,
    pl_PL: `- Aktualizacja do [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), z bardziej sprawiedliwym przydziałem skanów historycznych Silent Payments i poprawkami indeksowania, reorganizacji łańcucha oraz powiadomień portfela.
- Jeśli wcześniej skanowano portfel przy użyciu GPU, uruchom ponowne skanowanie z portfela, aby znaleźć płatności, które mógł pominąć poprzedni skan.`,
    fr_FR: `- Mise à jour vers [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), avec une répartition plus équitable des analyses historiques de Silent Payments et des corrections pour l’indexation, les réorganisations et les notifications aux portefeuilles.
- Si vous avez déjà analysé un portefeuille avec un GPU, lancez une nouvelle analyse depuis le portefeuille pour retrouver les paiements que la précédente a pu manquer.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
