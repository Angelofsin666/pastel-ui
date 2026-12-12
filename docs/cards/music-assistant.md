# Pastel Music Assistant

`custom:pastel-music-assistant-card` brings Music Assistant playback into the same white, pastel style as the rest of the collection. Pick a colour palette or set the background, tinted areas, accent and text colours individually. The layout fits a phone and offers large touch targets.

## Set up

1. Install and configure the [Music Assistant integration](https://www.home-assistant.io/integrations/music_assistant/) in Home Assistant.
2. Add **Pastel Music Assistant** from the card picker.
3. Add one or more `media_player` entities created by Music Assistant. The visual editor lets you search, type or paste each entity ID.
4. Choose a palette. The card background is white by default, including when Home Assistant uses a dark theme.
5. To enable search and favorites browsing, select your Music Assistant instance in the editor. If Home Assistant cannot list it, paste its config entry ID. You can find it by selecting an instance in the **Music Assistant: Search** action in Developer Tools and switching to YAML.

```yaml
type: custom:pastel-music-assistant-card
title: Music Assistant
subtitle: Music throughout the house
entity: media_player.living_room_ma
players:
  - media_player.living_room_ma
  - media_player.kitchen_ma
color: blue
config_entry_id: YOUR_MUSIC_ASSISTANT_CONFIG_ENTRY_ID
show_queue: true
show_search: true
show_rooms: true
```

The **Listen** tab follows the selected player’s real state, artwork and track position. Controls for play/pause, skip, seek, shuffle, repeat and volume activate only when the player reports support for them. The **Queue** tab reads up to 30 items and refreshes while open. **Search** finds tracks, albums, playlists, artists and radio from Music Assistant’s library and providers. The Favorites filter uses library favorites. Results can play now or be added to the queue. **Rooms** transfers the active queue to another configured Music Assistant player and can group compatible players using native Home Assistant media player actions.

For a favorite-current-song button, crossfade switch or autoplay switch exposed by Music Assistant, select their entities in the optional editor fields. These fields are particularly useful for a card dedicated to one player. Queue item removal or reordering is not exposed by the standard Music Assistant Home Assistant actions; use Music Assistant for those operations.

## Italiano

`custom:pastel-music-assistant-card` porta Music Assistant nello stile bianco e pastello della raccolta. Puoi scegliere una palette oppure impostare separatamente sfondo, aree colorate, accento e testi. I comandi sono ampi e adatti allo smartphone.

1. Installa e configura l’[integrazione Music Assistant](https://www.home-assistant.io/integrations/music_assistant/) in Home Assistant.
2. Aggiungi **Pastel Music Assistant** dal selettore delle card.
3. Inserisci uno o più `media_player` creati da Music Assistant. Nell’editor puoi cercare, scrivere o incollare gli ID.
4. Scegli la palette. Lo sfondo della card è bianco per impostazione iniziale anche con il tema scuro.
5. Per ricerca e preferiti, scegli l’istanza Music Assistant nell’editor. Se non appare nell’elenco, incolla il suo config entry ID: lo trovi selezionando l’istanza nell’azione **Music Assistant: Search** degli Strumenti per sviluppatori e passando alla vista YAML.

**Ascolta** mostra copertina, brano, avanzamento e controlli disponibili. **Coda** mostra fino a 30 elementi e si aggiorna mentre è aperta. **Cerca** cerca brani, album, playlist, artisti e radio; permette di ascoltare subito o aggiungere alla coda, e include un filtro per i preferiti della libreria. **Stanze** trasferisce la coda a un altro lettore Music Assistant configurato e può raggruppare i lettori compatibili con le azioni native di Home Assistant.

Puoi associare il pulsante “preferito”, lo switch Crossfade e lo switch Autoplay creati dall’integrazione. Questi campi sono utili soprattutto se dedichi una card a ciascun lettore. Le azioni standard di Music Assistant per Home Assistant non espongono rimozione o riordino dei singoli elementi della coda: per queste operazioni usa Music Assistant.
