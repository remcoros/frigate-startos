import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const FRIGATE_VERSION = '1.6.2'

export const current = VersionInfo.of({
  version: '1.6.2:2',
  releaseNotes: {
    en_US:
      'Requires StartOS 0.4.3 or later. Frigate keeps a local copy of malformed TOML or JSON settings files and rebuilds them. If settings were reset, review them in Configure Frigate.',
    es_ES:
      'Requiere StartOS 0.4.3 o posterior. Frigate guarda una copia local de los archivos de configuración con errores de sintaxis en TOML o JSON y los reconstruye. Si se han restablecido los ajustes, revísalos en Configurar Frigate.',
    de_DE:
      'Erfordert StartOS 0.4.3 oder neuer. Frigate speichert eine lokale Kopie von Konfigurationsdateien mit TOML- oder JSON-Syntaxfehlern und erstellt die Dateien neu. Prüfen Sie zurückgesetzte Einstellungen unter Frigate konfigurieren.',
    pl_PL:
      'Wymaga StartOS 0.4.3 lub nowszego. Frigate zachowuje lokalną kopię plików ustawień z błędami składni TOML lub JSON i odtwarza te pliki. Jeśli ustawienia zostały zresetowane, sprawdź je w akcji Skonfiguruj Frigate.',
    fr_FR:
      'Nécessite StartOS 0.4.3 ou une version ultérieure. Frigate conserve une copie locale des fichiers de configuration qui contiennent des erreurs de syntaxe TOML ou JSON, puis recrée ces fichiers. Si des réglages ont été réinitialisés, vérifiez-les dans Configurer Frigate.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
