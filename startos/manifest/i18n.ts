export const short = {
  en_US: 'Electrum server with Silent Payments scanning',
  es_ES: 'Servidor Electrum con escaneo de Pagos Silenciosos',
  de_DE: 'Electrum-Server mit Silent-Payments-Scan',
  pl_PL: 'Serwer Electrum ze skanowaniem Silent Payments',
  fr_FR: 'Serveur Electrum avec analyse des Silent Payments',
}

export const long = {
  en_US:
    'Frigate is an experimental Electrum server from the Sparrow Wallet team. It scans the blockchain for Silent Payments (BIP352) on behalf of wallets and can offload the scan to a GPU. Your wallet shares its private scan key and public spend key with Frigate, which holds them in memory for the session. These keys let Frigate identify your matching incoming Silent Payments without giving it spending authority. Pair it with Fulcrum or Electrs to serve ordinary address lookups alongside Silent Payments.',
  es_ES:
    'Frigate es un servidor Electrum experimental del equipo de Sparrow Wallet. Escanea la cadena de bloques en busca de Pagos Silenciosos (BIP352) en nombre de las carteras y puede delegar el escaneo en una GPU. Tu cartera comparte con Frigate su clave privada de escaneo y su clave pública de gasto, que el servidor mantiene en memoria durante la sesión. Estas claves le permiten identificar los Pagos Silenciosos que recibe tu cartera sin darle la capacidad de gastar los fondos. Combínalo con Fulcrum o Electrs para atender también las búsquedas de direcciones habituales.',
  de_DE:
    'Frigate ist ein experimenteller Electrum-Server vom Team hinter Sparrow Wallet. Er durchsucht die Blockchain im Auftrag von Wallets nach Silent Payments (BIP352) und kann den Scan auf eine GPU auslagern. Deine Wallet übermittelt ihren privaten Scan-Schlüssel und ihren öffentlichen Spend-Schlüssel an Frigate. Frigate hält die Schlüssel für die Dauer der Sitzung im Arbeitsspeicher. Damit kann Frigate die eingehenden Silent Payments deiner Wallet erkennen, ohne das Guthaben ausgeben zu können. In Kombination mit Fulcrum oder Electrs beantwortet er zusätzlich gewöhnliche Adressabfragen.',
  pl_PL:
    'Frigate to eksperymentalny serwer Electrum od zespołu Sparrow Wallet. Skanuje łańcuch bloków w poszukiwaniu Silent Payments (BIP352) w imieniu portfeli i może wykonywać skanowanie na GPU. Twój portfel udostępnia Frigate prywatny klucz skanowania i publiczny klucz wydawania środków. Frigate trzyma je w pamięci na czas sesji. Dzięki nim może rozpoznać Silent Payments przychodzące do Twojego portfela bez możliwości wydawania środków. W połączeniu z Fulcrum lub Electrs obsługuje także zwykłe wyszukiwanie adresów.',
  fr_FR:
    "Frigate est un serveur Electrum expérimental de l'équipe de Sparrow Wallet. Il analyse la chaîne de blocs à la recherche de Silent Payments (BIP352) pour le compte des portefeuilles et peut confier l'analyse à un GPU. Votre portefeuille communique sa clé privée de scan et sa clé publique de dépense à Frigate, qui les conserve en mémoire pendant la session. Ces clés lui permettent d'identifier les Silent Payments reçus par votre portefeuille sans lui donner la possibilité de dépenser les fonds. Associé à Fulcrum ou Electrs, il répond en plus aux recherches d'adresses classiques.",
}

export const bitcoindDescription = {
  en_US: 'Provides the blocks Frigate indexes, and new block events over ZMQ.',
  es_ES:
    'Proporciona los bloques que Frigate indexa y los eventos de nuevos bloques por ZMQ.',
  de_DE:
    'Liefert die Blöcke, die Frigate indiziert, sowie neue Blockereignisse über ZMQ.',
  pl_PL:
    'Dostarcza bloki indeksowane przez Frigate oraz zdarzenia nowych bloków przez ZMQ.',
  fr_FR:
    'Fournit les blocs que Frigate indexe ainsi que les événements de nouveaux blocs via ZMQ.',
}

export const electrumBackendDescription = {
  en_US: 'Serves ordinary address lookups alongside Silent Payments.',
  es_ES:
    'Atiende las búsquedas de direcciones habituales junto a los Pagos Silenciosos.',
  de_DE:
    'Beantwortet gewöhnliche Adressabfragen zusätzlich zu Silent Payments.',
  pl_PL: 'Obsługuje zwykłe wyszukiwanie adresów obok Silent Payments.',
  fr_FR:
    "Répond aux recherches d'adresses classiques en plus des Silent Payments.",
}
