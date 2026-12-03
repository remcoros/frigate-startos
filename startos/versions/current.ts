import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const FRIGATE_VERSION = '1.6.2'

export const current = VersionInfo.of({
  version: '1.6.2:0',
  releaseNotes: {
    en_US: `- Update to [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), with fairer historical Silent Payments scans and fixes for indexing, reorgs, and wallet notifications.
- Fix Frigate failing to start when **Electrum Server** is set to **None**.
- If you previously scanned a wallet on a GPU, run a new scan from the wallet to find payments that the earlier scan may have missed.
- Frigate now refuses to start when **Compute Backend** is **GPU only** and it finds no usable GPU. If Frigate does not start after this update, select **Auto (prefer GPU)** or **CPU only** in **Configure Frigate**.`,
    es_ES: `- Actualización a [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), con un reparto más equitativo de los escaneos históricos de Silent Payments y correcciones en la indexación, las reorganizaciones y las notificaciones a las carteras.
- Frigate ya no falla al iniciarse cuando **Servidor Electrum** está en **Ninguno**.
- Si antes escaneaste una cartera con una GPU, inicia otro escaneo desde la cartera para encontrar pagos que el anterior pudo omitir.
- Frigate ahora se niega a iniciarse cuando **Motor de cálculo** está en **Solo GPU** y no encuentra ninguna GPU utilizable. Si Frigate no se inicia tras esta actualización, selecciona **Automático (preferir GPU)** o **Solo CPU** en **Configurar Frigate**.`,
    de_DE: `- Aktualisierung auf [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2) mit fairerer Verteilung historischer Silent-Payments-Scans und Korrekturen bei Indexierung, Reorganisationen und Wallet-Benachrichtigungen.
- Frigate startet wieder, wenn als **Electrum-Server** **Keiner** gewählt ist.
- Wenn du eine Wallet zuvor mit einer GPU gescannt hast, starte in der Wallet einen neuen Scan, um möglicherweise übersehene Zahlungen zu finden.
- Frigate verweigert jetzt den Start, wenn das **Rechen-Backend** auf **Nur GPU** steht und keine nutzbare GPU gefunden wird. Startet Frigate nach diesem Update nicht, wähle **Automatisch (GPU bevorzugen)** oder **Nur CPU** unter **Frigate konfigurieren**.`,
    pl_PL: `- Aktualizacja do [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), z bardziej sprawiedliwym przydziałem skanów historycznych Silent Payments i poprawkami indeksowania, reorganizacji łańcucha oraz powiadomień portfela.
- Frigate znów uruchamia się, gdy jako **Serwer Electrum** wybrano **Brak**.
- Jeśli wcześniej skanowano portfel przy użyciu GPU, uruchom ponowne skanowanie z portfela, aby znaleźć płatności, które mógł pominąć poprzedni skan.
- Frigate odmawia teraz uruchomienia, gdy **Zaplecze obliczeniowe** ma ustawienie **Tylko GPU**, a nie zostanie znalezione działające GPU. Jeśli Frigate nie uruchamia się po tej aktualizacji, wybierz **Automatycznie (preferuj GPU)** lub **Tylko CPU** w **Skonfiguruj Frigate**.`,
    fr_FR: `- Mise à jour vers [Frigate 1.6.2](https://github.com/sparrowwallet/frigate/releases/tag/1.6.2), avec une répartition plus équitable des analyses historiques de Silent Payments et des corrections pour l’indexation, les réorganisations et les notifications aux portefeuilles.
- Frigate démarre de nouveau lorsque **Serveur Electrum** est réglé sur **Aucun**.
- Si vous avez déjà analysé un portefeuille avec un GPU, lancez une nouvelle analyse depuis le portefeuille pour retrouver les paiements que la précédente a pu manquer.
- Frigate refuse désormais de démarrer lorsque **Moteur de calcul** est réglé sur **GPU uniquement** et qu’aucun GPU utilisable n’est trouvé. Si Frigate ne démarre pas après cette mise à jour, sélectionnez **Automatique (préférer le GPU)** ou **CPU uniquement** dans **Configurer Frigate**.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
