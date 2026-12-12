# Pastel UI v1.12.0

## English

**Pastel Music Assistant is here.** The new white Pastel Flow card puts live artwork and playback, queue, search, library favorites and room transfer and supported speaker grouping in one phone friendly layout. Choose a palette or individual colours, then connect one or more Music Assistant players in a visual editor that accepts pasted entity IDs. Optional favorite, crossfade and autoplay entities are supported. Pastel UI now includes **105 cards**. [Music Assistant guide](docs/cards/music-assistant.md) · [Full changelog](CHANGELOG.md).

## Italiano

**Arriva Pastel Music Assistant.** La nuova card bianca Pastel Flow riunisce copertina e riproduzione in tempo reale, coda, ricerca, preferiti e trasferimento e raggruppamento dei lettori compatibili in un’interfaccia comoda sul telefono. Scegli una palette o i singoli colori e collega uno o più lettori Music Assistant con l’editor visuale che accetta gli ID incollati. Sono disponibili anche le entità facoltative per preferito, Crossfade e Autoplay. Pastel UI comprende ora **105 card**. [Guida Music Assistant](docs/cards/music-assistant.md) · [Changelog completo](CHANGELOG.md).

---

# Pastel UI v1.11.5

## English

**Pastel Appliance now displays SmartThinQ remaining time correctly.** Duration sensors in `H:MM:SS` format appear in the main metric tile. Numeric duration sensors and saved card configurations remain compatible. [Full changelog](CHANGELOG.md).

## Italiano

**Pastel Appliance ora mostra correttamente il tempo residuo SmartThinQ.** I sensori di durata in formato `H:MM:SS` compaiono nel riquadro principale. I sensori numerici e le configurazioni salvate restano compatibili. [Changelog completo](CHANGELOG.md).

---

# Pastel UI v1.11.4

## English

**Pastel Appliance and Pastel Robot are easier to configure on phones.** Entity fields now let you search, type or paste a complete `entity_id` instead of scrolling through a long dropdown. Relevant entities still appear as suggestions. Existing configurations remain compatible. [Full changelog](CHANGELOG.md).

## Italiano

**Pastel Appliance e Pastel Robot sono più facili da configurare sul telefono.** Nei campi delle entità puoi cercare, scrivere o incollare un `entity_id` completo senza scorrere lunghi menu. Le entità pertinenti restano disponibili come suggerimenti. Le configurazioni esistenti restano compatibili. [Changelog completo](CHANGELOG.md).

---

# Pastel UI v1.11.3

## English

Open door and window names in **Pastel Security Overview** now appear in larger, bolder labels that are easier to spot on a phone. Sensor matching and saved configurations are unchanged. [Full changelog](CHANGELOG.md).

## Italiano

I nomi delle porte e finestre aperte in **Pastel Security Overview** ora compaiono in etichette più grandi e ben visibili sul telefono. Il riconoscimento dei sensori e le configurazioni salvate non cambiano. [Changelog completo](CHANGELOG.md).

---

# Pastel UI v1.11.2

## English

**Pastel Security Overview now tells you which doors and windows are open.** The count remains visible, with the open sensors named underneath. Existing door and window tiles look up matching Home Assistant binary sensors automatically. If the count and names differ, the card reports how many openings still need identification.

In the visual editor, choose the opening type or select the exact sensors to include. Existing configurations remain valid. The collection still contains **104 card types**. [Security guide](docs/cards/security.md) · [Full changelog](CHANGELOG.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Pastel Security Overview ora dice quali porte e finestre sono aperte.** Il conteggio rimane visibile e sotto compaiono i nomi dei sensori aperti. I riquadri esistenti cercano automaticamente i sensori binari corrispondenti di Home Assistant. Se numero e nomi non coincidono, la card segnala quante aperture restano da identificare.

Nell’editor visuale puoi scegliere il tipo di apertura oppure indicare esattamente i sensori da includere. Le configurazioni esistenti restano valide. La collezione contiene ancora **104 tipi di card**. [Guida sicurezza](docs/cards/security.md) · [Changelog completo](CHANGELOG.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.11.0

## English

**Pastel Cameras brings the collection to 104 card types.** See all your chosen cameras together in one Pastel card, as a phone-friendly grid or a full-width list. Tap any preview for Home Assistant's larger camera view and live video when the camera supports it.

The visual editor filters the search to cameras and lets you add, rename, reorder and remove as many as you need. Choose a preset palette or custom colours. No personal entity IDs are included. [Camera guide](docs/cards/cameras.md) · [Full changelog](CHANGELOG.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Pastel Cameras porta la collezione a 104 tipi di card.** Vedi tutte le telecamere scelte insieme in una sola card Pastel, in griglia adatta al telefono o in elenco a larghezza piena. Tocca un'anteprima per aprire la vista grande di Home Assistant e il video dal vivo quando la telecamera lo supporta.

L'editor visuale limita la ricerca alle telecamere e permette di aggiungerne, rinominarne, riordinarne e rimuoverne quante vuoi. Scegli una palette o colori personalizzati. Nessuna entità personale è inclusa. [Guida telecamere](docs/cards/cameras.md) · [Changelog completo](CHANGELOG.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.10.1

## English

**Waste Collection now shows the next pickup beside the bin.** Leave the main value entity empty and the card chooses the nearest upcoming collection from your configured rows. In the example where organic waste is collected tomorrow, the large value reads “Umido” today. Your manually selected main value still takes precedence. The collection remains at **103 card types**.

The visual editor and bilingual guide explain this behaviour. Automated tests and the bundle build pass. No real Home Assistant calendar or device was changed. [Full changelog](CHANGELOG.md) · [Waste Collection guide](docs/cards/equipment.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Waste Collection ora mostra la prossima raccolta accanto al bidone.** Lascia vuota l’entità del valore principale: la card sceglie la raccolta futura più vicina tra le righe configurate. Se domani raccolgono l’umido, oggi il riquadro grande mostra “Umido”. Un valore principale scelto manualmente mantiene la precedenza. Il catalogo resta a **103 tipi di card**.

Il comportamento è spiegato nell’editor visuale e nella guida bilingue. Test automatici e compilazione superati. Nessun calendario o dispositivo reale di Home Assistant è stato modificato. [Changelog completo](CHANGELOG.md) · [Guida Waste Collection](docs/cards/equipment.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.10.0

## English

**Pastel Radiator Valves brings the collection to 103 card types.** One card brings together as many thermostatic radiator valves as you need. The large radiator illustration anchors the average room temperature; each room shows its actual temperature, status, target and optional battery level.

Add and reorder rooms in the visual editor, select their Home Assistant `climate` entities and customize names, colours and optional sensors. The +/− controls use each valve's own step and temperature limits. A press does not invent a new state: the displayed target changes when Home Assistant reports it. No personal entity IDs are included, and existing cards remain compatible.

Automated tests, bundle build and phone-width demo checks pass; no physical valves were operated. [Full changelog](CHANGELOG.md) · [Radiator Valves guide](docs/cards/radiator-valves.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Pastel Radiator Valves porta la collezione a 103 tipi di card.** Una card riunisce tutte le valvole termostatiche che vuoi. Il grande disegno del termosifone accompagna la temperatura media; ogni stanza mostra temperatura reale, stato, valore impostato e batteria facoltativa.

Nell'editor visuale aggiungi e riordini le stanze, scegli le entità `climate` di Home Assistant e personalizzi nomi, colori e sensori facoltativi. I controlli +/− rispettano passo e limiti di ciascuna valvola. Il valore mostrato cambia quando Home Assistant lo riporta, senza anticipare lo stato. Non sono presenti ID personali e le card esistenti restano compatibili.

Test automatici, compilazione e verifica della demo su telefono superati; nessuna valvola fisica è stata comandata. [Changelog completo](CHANGELOG.md) · [Guida Radiator Valves](docs/cards/radiator-valves.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.9.0

## English

**Seven new cards bring Pastel UI to 102 card types:** Chicken Coop, Parking Spot, Hydroponic Garden, Treadmill, E-Bike, Energy Tariff and Electric Scooter. Each has a large, distinct illustration that fits the collection and a layout checked for phones.

Choose your own sensors, helpers, status entity, colours, labels and actions. The E-Bike and Electric Scooter are separate cards. Energy Tariff's **Today / Tomorrow** buttons show the two price sensors you select; they never send a service command. All other new commands stay disabled until configured, and the displayed state follows Home Assistant rather than assuming a press succeeded. No personal entity IDs are built in. Existing cards and configurations remain compatible.

Automated tests, bundle build and phone-width demo checks pass; physical devices were not operated. [Full changelog](CHANGELOG.md) · [Equipment guide](docs/cards/equipment.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Sette nuove card portano Pastel UI a 102 tipi:** Chicken Coop, Parking Spot, Hydroponic Garden, Treadmill, E-Bike, Energy Tariff ed Electric Scooter. Ciascuna ha un grande disegno distinto, coerente con la collezione, e un layout verificato su telefono.

Scegli i tuoi sensori, aiutanti, entità di stato, colori, nomi e azioni. E-Bike ed Electric Scooter sono card separate. I pulsanti **Oggi / Domani** di Energy Tariff mostrano i due sensori di prezzo che associ; non inviano comandi. Gli altri nuovi comandi restano disabilitati fino alla configurazione e lo stato mostrato segue Home Assistant. Nessun ID personale è preimpostato. Le card e le configurazioni esistenti restano compatibili.

Test automatici, compilazione e verifica della demo su telefono superati; nessun dispositivo fisico è stato comandato. [Changelog completo](CHANGELOG.md) · [Guida dispositivi](docs/cards/equipment.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.8.0

## English

**Ten new cards bring Pastel UI to 95 card types:** Humidifier, Wine Cellar, Water Softener, Sauna, Electric Fireplace, Parcel Box, Smart Scale, Compost Bin, Aroma Diffuser and Bird Feeder. Each has a large, distinct illustration that matches the collection and controls sized for phones.

Choose your own sensors, helpers, status entity, colours, labels and script or entity actions. Bird Feeder can also open any selected Home Assistant camera without replacing its food-level display. No personal entity IDs are built in. Existing cards and configurations remain compatible.

Automated tests, bundle build and phone-width demo checks pass; physical devices were not operated. [Full changelog](CHANGELOG.md) · [Equipment guide](docs/cards/equipment.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Dieci nuove card portano Pastel UI a 95 tipi:** Humidifier, Wine Cellar, Water Softener, Sauna, Electric Fireplace, Parcel Box, Smart Scale, Compost Bin, Aroma Diffuser e Bird Feeder. Ciascuna ha un grande disegno distinto, coerente con la collezione, e comandi comodi sul telefono.

Scegli i tuoi sensori, aiutanti, entità di stato, colori, nomi e azioni script o entità. Bird Feeder può anche aprire qualsiasi telecamera Home Assistant selezionata senza sostituire il livello del mangime. Nessun ID personale è preimpostato. Le card e le configurazioni esistenti restano compatibili.

Test automatici, compilazione e verifica della demo su telefono superati; nessun dispositivo fisico è stato comandato. [Changelog completo](CHANGELOG.md) · [Guida dispositivi](docs/cards/equipment.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.7.0

## English

**Eight new cards bring Pastel UI to 85 card types:** Air Purifier, Air Multiplier, Ice Maker, Bread Maker, Toaster, Smart Toothbrush, Smart Mirror and Smart Toilet. Each has a distinct full-size Pastel illustration, editable palette and labels, selectable readings and configurable controls sized for phones.

For Air Purifier and Air Multiplier, select an optional Home Assistant `fan` entity to get native power, speed and oscillation controls when your device supports them. The display follows the entity's actual state; script buttons remain available for brand-specific modes. The other six cards accept your own sensors and actions. No personal entity IDs are built in, and existing cards remain compatible.

Automated tests and the bundle build pass; physical devices were not operated. [Full changelog](CHANGELOG.md) · [Equipment guide](docs/cards/equipment.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Otto nuove card portano Pastel UI a 85 tipi:** Air Purifier, Air Multiplier, Ice Maker, Bread Maker, Toaster, Smart Toothbrush, Smart Mirror e Smart Toilet. Ognuna ha un grande disegno Pastel dedicato, palette e nomi modificabili, valori selezionabili e comandi comodi sul telefono.

Per Air Purifier e Air Multiplier puoi scegliere un'entità `fan` di Home Assistant e usare accensione, velocità e oscillazione native quando il dispositivo le supporta. Il valore mostrato segue lo stato reale; i pulsanti script rimangono disponibili per le modalità specifiche del marchio. Le altre sei card accettano i tuoi sensori e comandi. Nessuna entità personale è preimpostata e le card esistenti restano compatibili.

Test automatici e compilazione superati; nessun dispositivo fisico è stato comandato. [Changelog completo](CHANGELOG.md) · [Guida dispositivi](docs/cards/equipment.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.6.0

## English

**Twenty-one new cards bring Pastel UI to 77 card types.** Awning and Curtains give motorised fabric covers their own full-size illustrations and comfortable phone controls. The fabric follows the real position from your selected Home Assistant `cover` or percentage sensor, whether changed on the card, by an automation or elsewhere. Use native cover services and a position slider when available, or assign your own scripts to Open, Stop and Close. Names, colours, labels and extra readings are editable.

Nineteen more dedicated cards cover access, comfort, garden, utility and energy devices: Safe, Adjustable Bed, Electric Blanket, Garden Fountain, Window Cleaner, Skylight, Air Compressor, Stairlift, Fish Feeder, Shower, Smart Desk, Outdoor Grill, Snow Melt, Septic Tank, Generator, NAS, Water Meter, Gas Meter and Power Panel. Their full-size Pastel illustrations match the established cards. None assumes your entity IDs; configure the entities and actions in the visual editor. Existing configurations stay compatible.

Tests, build and mobile-width demo checks pass; physical devices were not operated. [Full changelog](CHANGELOG.md) · [Fabric-cover guide](docs/cards/fabric-covers.md) · [Equipment guide](docs/cards/equipment.md). Development was assisted by AI tools under maintainer review; [requests for cards and improvements are welcome](CONTRIBUTING.md).

## Italiano

**Ventuno nuove card portano Pastel UI a 77 tipi.** Awning e Curtains hanno disegni grandi e diversi per tenda da sole e tende interne, con comandi comodi sul telefono. Il tessuto segue la posizione reale della `cover` o del sensore percentuale scelto, anche quando cambia tramite automazioni o altrove. Puoi usare i servizi nativi e il cursore di posizione, quando disponibili, oppure associare i tuoi script ad Apri, Ferma e Chiudi. Nomi, colori, etichette e valori aggiuntivi sono modificabili.

Diciannove altre card dedicate coprono accessi, comfort, giardino, utenze ed energia: Safe, Adjustable Bed, Electric Blanket, Garden Fountain, Window Cleaner, Skylight, Air Compressor, Stairlift, Fish Feeder, Shower, Smart Desk, Outdoor Grill, Snow Melt, Septic Tank, Generator, NAS, Water Meter, Gas Meter e Power Panel. I loro grandi disegni sono coerenti con le altre card Pastel. Nessuna usa entità personali: scegli entità e comandi nell'editor visuale. Le configurazioni precedenti restano compatibili.

Test, compilazione e verifica della demo su telefono superati; nessun dispositivo fisico è stato comandato. [Changelog completo](CHANGELOG.md) · [Guida tende](docs/cards/fabric-covers.md) · [Guida dispositivi](docs/cards/equipment.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e migliorie sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.5.0

## English

Two new heating cards join Pastel UI: **Fan Heater** and **Infrared Panel**. The suite now has **56 card types**. Both cards offer a large device illustration, room-temperature and power readings, a target-temperature helper, and configurable power and temperature actions. Their visual editors let you choose your own Home Assistant entities, scripts, labels and colours. The displayed status and target always follow the selected entities; unconfigured actions remain disabled.

**Doorbell** buttons are now larger and easier to tap on phones, with clearer icons and labels. Existing card configurations remain compatible. Automated tests and the bundle build pass; physical devices were not operated. [Full changelog](CHANGELOG.md) · [Heating-card guide](docs/cards/equipment.md). Development was assisted by AI tools under maintainer review; [card and improvement requests are welcome](CONTRIBUTING.md).

## Italiano

Arrivano due card per il riscaldamento: **Fan Heater** (stufetta ad aria) e **Infrared Panel** (pannello riscaldante). Pastel UI comprende ora **56 tipi di card**. Entrambe offrono un disegno grande, temperatura ambiente, consumo, aiutante della temperatura impostata e comandi configurabili per alimentazione e temperatura. Nell’editor puoi scegliere entità, script, nomi e colori del tuo impianto. Stato e valore impostato seguono sempre le entità associate; i comandi non configurati restano disabilitati.

I pulsanti del **citofono** sono più grandi e comodi da premere sul telefono, con icone e testi più leggibili. Le configurazioni esistenti restano compatibili. Test automatici e compilazione superati; nessun dispositivo fisico è stato comandato. [Changelog completo](CHANGELOG.md) · [Guida alle card](docs/cards/equipment.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di card e miglioramenti sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.4.0

## English

Nine new Pastel cards are here: **UPS, Home Network, Electric Car, Aquarium, Greenhouse, Mailbox, Kitchen Robot, Waste Collection and Thermostat**. They bring the suite to **54 card types**, all with configurable colours and user-selected entities. Kitchen Robot has a bowl-and-screen illustration inspired by multifunction cooking appliances.

Waste Collection accepts calendars, sensors, input selects and booleans, with any number of named collection rows. Thermostat controls a selected Home Assistant `climate` entity using only its reported modes and target-temperature limits. Existing cards and configurations remain compatible.

Automated tests and the bundle build pass; real devices have not been operated. [Full changelog](CHANGELOG.md) · [Equipment guide](docs/cards/equipment.md) · [Thermostat guide](docs/cards/thermostat.md). Development was assisted by AI tools under maintainer review; [card requests are welcome](CONTRIBUTING.md).

## Italiano

Arrivano nove card Pastel: **UPS, Home Network, Electric Car, Aquarium, Greenhouse, Mailbox, Kitchen Robot, Waste Collection e Thermostat**. La raccolta comprende ora **54 tipi di card**, con colori ed entità personalizzabili. Kitchen Robot mostra un boccale con manico e base con schermo, nello stile dei robot da cucina multifunzione.

Waste Collection accetta calendari, sensori, `input_select` e booleani, con tutte le raccolte nominate che servono. Thermostat comanda un’entità `climate` scelta dall’utente e mostra solo le modalità e i limiti di temperatura supportati dal dispositivo. Le card e le configurazioni precedenti restano compatibili.

Test automatici e compilazione superati; nessun dispositivo fisico è stato comandato. [Changelog completo](CHANGELOG.md) · [Guida dispositivi](docs/cards/equipment.md) · [Guida termostato](docs/cards/thermostat.md). Lo sviluppo è stato assistito da IA sotto la revisione del manutentore; [le richieste di nuove card sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.3.1

## English

**Pellet Stove now supports a pellet-bag counter.** Select a Home Assistant `counter` helper in the new **Aiutante contatore sacchi** field. A “Sacchi disponibili” tile then displays its live value. If you leave the field empty, your stove card looks exactly as before. The card reads the counter but never decrements it; your refill automation remains responsible for that change. Climate AC and the other 44 cards are unchanged.

Automated tests and the bundle build pass. [Full changelog](CHANGELOG.md) · [Pellet Stove guide](docs/cards/stove.md). Development was assisted by AI tools under maintainer review, and [card requests are welcome](CONTRIBUTING.md).

## Italiano

**Pellet Stove ora mostra il contatore dei sacchi di pellet.** Seleziona un aiutante `counter` nel nuovo campo **Aiutante contatore sacchi**: comparirà il riquadro “Sacchi disponibili” con il valore aggiornato. Lascia il campo vuoto per mantenere la card identica a prima. La card legge il contatore senza scalarlo; se ne occupa la tua automazione al rabbocco. Climate AC e le altre 44 card restano invariate.

Test automatici e compilazione superati. [Changelog completo](CHANGELOG.md) · [Guida Pellet Stove](docs/cards/stove.md). Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [le richieste di card sono benvenute](CONTRIBUTING.md).

---

# Pastel UI v1.3.0

## English

Five new cards join Pastel UI: **Garage & Gate**, **Doorbell**, **Smart Lock**, **Air Quality** and **Water Safety**. The suite now includes **45 card types**. Garage & Gate labels its main cover “Basculante” by default. Doorbell accepts any Home Assistant `camera` entity, displays a still preview and opens the native camera viewer for Live. Cover, lock and valve controls follow actual entity state and supported Home Assistant features. Water Safety can show any number of named leak sensors. Names, colours, optional readings and extra script buttons can be configured in the visual editor. No personal entity IDs are included in defaults.

Automated tests and the bundle build pass. These cards have been exercised with simulated Home Assistant entities; operation against physical devices remains unverified. [Full changelog](CHANGELOG.md) · [Configuration guide](docs/cards/equipment.md) · [Install with HACS](docs/installation.md). AI tools assisted development under maintainer review, and [card requests are welcome](CONTRIBUTING.md).

## Italiano

Pastel UI aggiunge cinque card: **Garage & Gate**, **Doorbell**, **Smart Lock**, **Air Quality** e **Water Safety**. La raccolta comprende ora **45 tipi di card**. Garage & Gate chiama “Basculante” il `cover` principale. Doorbell accetta qualsiasi entità `camera`, mostra un'anteprima e apre il visualizzatore nativo con Live. I comandi di `cover`, `lock` e `valve` seguono lo stato reale e le funzioni supportate. Water Safety può mostrare quanti sensori perdite servono. Nomi, colori, valori opzionali e pulsanti script aggiuntivi sono configurabili nell'editor. Nessun ID personale è preimpostato.

Test automatici e compilazione superati. Le card sono state provate con entità Home Assistant simulate; il comando di dispositivi fisici resta da verificare. [Changelog completo](CHANGELOG.md) · [Guida](docs/cards/equipment.md) · [Installazione HACS](docs/installation.md). Il progetto è stato sviluppato con aiuto dell'IA sotto la revisione del manutentore e [accoglie richieste di nuove card](CONTRIBUTING.md).

---

# Pastel UI v1.2.0

## English

**Eleven new cards:** 3D Printer, Printer, Rainwater Tank, Ventilation, Range Hood, Litter Robot, Pet Bowls, Chicken Feeder, Irrigation, Solar and Home Battery. Each has a dedicated Pastel illustration, selectable readings and customizable controls. The final Litter Robot illustration shows a seated cat, and Chicken Feeder includes a hen. Irrigation supports any number of zones with independent state, start and stop commands. Percentage-based main readings include a level bar. The existing 29 card types and saved configurations remain compatible; Pastel UI now offers **40 card types**.

The bundle and automated tests pass; all eleven cards were rendered in a simulated browser at phone width. Physical devices were not operated. [Read the full changelog](CHANGELOG.md) and [configuration guide](docs/cards/equipment.md). Update Pastel UI to v1.2.0 through HACS, then reload the Home Assistant frontend. The project welcomes [card requests and contributions](CONTRIBUTING.md) and was developed with AI assistance under maintainer review.

## Italiano

**Undici nuove card:** stampante 3D, stampante, raccolta acqua piovana, VMC, cappa cucina, lettiera robot, ciotole acqua/cibo, mangiatoia galline, irrigazione, fotovoltaico e batterie di accumulo. Ognuna ha un disegno Pastel dedicato, valori selezionabili e comandi personalizzabili. La lettiera mostra un gatto seduto e la mangiatoia include una gallina. Irrigation gestisce un numero libero di zone con stato, avvio e arresto indipendenti. I valori principali in percentuale mostrano una barra di livello. I 29 tipi precedenti e le configurazioni salvate restano compatibili: Pastel UI comprende ora **40 tipi di card**.

Il pacchetto e i test automatici passano; tutte le undici card sono state renderizzate nella demo simulata a larghezza telefono. Nessun dispositivo fisico è stato comandato. Consulta il [changelog completo](CHANGELOG.md) e la [guida alla configurazione](docs/cards/equipment.md). Aggiorna Pastel UI alla v1.2.0 da HACS, poi ricarica l'interfaccia Home Assistant. Sono benvenute [richieste di card e contributi](CONTRIBUTING.md); lo sviluppo ha ricevuto l'aiuto dell'IA sotto la revisione del manutentore.

---

# Pastel UI v1.1.0

## English

**Nine new cards in the Pastel style:** Pool, basement Sump Pumps, Water Booster, Coffee Machine, Air Fryer, Boiler, Hot Water, EV Charger and Pool Robot. Each has a dedicated illustration, live values, optional status and phone-friendly controls. Choose your own entities and add as many script or native-action buttons as needed in the visual editor. No personal entity IDs are built in; missing values show `—` and unconfigured commands remain disabled.

Pastel UI now includes **29 card types** in one HACS Dashboard download. Existing card IDs and saved configurations remain unchanged. See the [configuration guide](docs/cards/equipment.md) and [full changelog](CHANGELOG.md). Automated tests cover registration, actions and missing data; the new cards have not been tested with specific physical devices.

To update, download v1.1.0 in HACS and reload your dashboard. Confirm one `/hacsfiles/pastel-ui/pastel-ui.js` JavaScript module resource. [Card requests and contributions](CONTRIBUTING.md) are welcome. AI tools assisted development under maintainer review.

## Italiano

**Nove nuove card nello stile Pastel:** Pool, Sump Pumps per le pompe anti-allagamento dei sotterranei, Water Booster, Coffee Machine, Air Fryer, Boiler, Hot Water, EV Charger e Pool Robot. Ognuna ha un disegno dedicato, valori aggiornati, stato opzionale e pulsanti comodi sul telefono. Nell'editor scegli le tue entità e aggiungi tutti i comandi script o nativi necessari. Nessun ID personale è incorporato; valori mancanti mostrano `—` e comandi non configurati restano disabilitati.

Pastel UI comprende ora **29 tipi di card** in un solo download HACS. Gli ID e le configurazioni esistenti restano invariati. Consulta la [guida](docs/cards/equipment.md) e il [changelog](CHANGELOG.md). I test coprono registrazione, azioni e dati mancanti; i nuovi tipi non sono stati provati sui singoli dispositivi fisici.

Per aggiornare, scarica la v1.1.0 in HACS e ricarica la dashboard. Verifica che ci sia una sola risorsa JavaScript Module `/hacsfiles/pastel-ui/pastel-ui.js`. Sono benvenute [richieste di card e contributi](CONTRIBUTING.md). Il progetto è stato sviluppato con l'aiuto dell'IA e la revisione del manutentore.

---

# Pastel UI v1.0.2

## English

**Lawn Mower correction:** the gallery preview and the `custom:pastel-lawn-mower-card` itself now show the green Robot-style card with the correct mower illustration, live status and supported native controls. Previously saved mower and sensor fields are mapped automatically; a custom `image_url` is replaced by the shared illustration. The published example uses fictional data. See [migration](docs/migration.md).

**Maintenance update:** fixes the gallery layout and Italian catalog text. Card behaviour and saved configurations are unchanged from v1.0.0.

**Pastel UI reaches its first stable release:** 20 coordinated cards in one HACS Dashboard download, with visual editors, configurable entity associations and phone-friendly controls.

### New in 1.0

- **Pastel Christmas Tree:** the approved garland illustration follows a selected light or switch. Brightness is shown and controlled when the light supports it. Add any number of script or scene atmospheres, each with editable name, icon and colour. An optional helper identifies the active atmosphere without guessing from the last command. Optional scripts handle power for script-driven setups.
- **Clearer starting point:** the HACS-facing README and installation guide now put the entire catalog, customization, migration and limitations up front in English followed by Italian. New contribution guidance explicitly welcomes requests for cards and changes, and discloses AI assistance.
- **Portable defaults:** the default Alarm title is now generic; existing custom titles remain saved. The source was audited for fixed personal entity IDs. Demo IDs are fictional and live only in the demo and examples.

### What matured during beta

Script-controlled AC and pellet stove, configurable native/script alarm controls, a security overview, mobile lights and roller-shutter controls, live weather, TV controls, room temperature tiles, appliance and robot discovery, and the original sensor and utility cards now share one suite. Picker names are consistent English names; saved card type IDs remain stable. The former standalone `light-card` and `tapparella-card` type IDs remain compatibility aliases.

### Upgrade

Install or update **Pastel UI** in HACS, then reload the dashboard. Confirm a single `/hacsfiles/pastel-ui/pastel-ui.js` JavaScript module resource. If you still load a standalone Pastel resource, read [migration](docs/migration.md) before removing it. Retired Climate/Thermostat and Temperature & Humidity card types are **not** restored by 1.0; replace them as described in the migration guide.

### Verification and limits

Automated tests and a local browser demo use simulated Home Assistant state. HACS installation has been checked on the maintainer's Home Assistant, but the new Christmas Tree card has not operated a physical tree. Service support varies by integration. See [testing](docs/testing.md) for exact coverage. Pastel UI is community maintained and not affiliated with Home Assistant.

## Italiano

**Correzione Lawn Mower:** l’anteprima nella galleria e la card `custom:pastel-lawn-mower-card` mostrano il design verde di Robot, con il tagliaerba corretto, stato aggiornato e comandi nativi supportati. Le vecchie associazioni per tagliaerba e sensori sono lette automaticamente; un’eventuale `image_url` viene sostituita dall’illustrazione comune. L’esempio pubblico usa dati fittizi. Consulta la [migrazione](docs/migration.md).

**Aggiornamento di manutenzione:** corregge la galleria e il testo italiano del catalogo. Comportamento delle card e configurazioni salvate sono invariati rispetto alla v1.0.0.

**Pastel UI arriva alla prima versione stabile:** 20 card coerenti in un solo download HACS Dashboard, con editor visuali, entità configurabili e comandi pensati per il telefono.

### Novità della 1.0

- **Pastel Christmas Tree:** la ghirlanda approvata segue una luce o un interruttore scelto dall'utente. La luminosità appare se supportata. Aggiungi tutte le atmosfere script o scena che vuoi, con nome, icona e colore modificabili. Un aiutante opzionale identifica l'atmosfera attiva senza dedurla dall'ultimo comando. Per impianti basati su script si possono associare anche accensione e spegnimento.
- **Presentazione completa:** README visibile in HACS e guida d'installazione descrivono catalogo, personalizzazione, migrazione e limiti prima in inglese e poi in italiano. La nuova guida ai contributi invita a chiedere card e modifiche e dichiara l'aiuto dell'IA.
- **Configurazioni trasferibili:** il nome iniziale di Alarm diventa generico; i nomi già salvati restano invariati. Il codice è stato controllato per ID di entità personali fissi. La demo usa solo ID fittizi.

### Crescita durante la beta

Clima e stufa comandati da script, allarme nativo/script, riepilogo sicurezza, luci e tapparelle mobile, meteo, TV, temperatura a riquadri, scoperta di elettrodomestici e robot e card dei sensori condividono ora la stessa suite. I nomi pubblici sono in inglese, gli ID delle card salvate restano validi. `light-card` e `tapparella-card` restano alias di compatibilità.

### Aggiornamento

Installa o aggiorna **Pastel UI** in HACS e ricarica la dashboard. Controlla che ci sia una sola risorsa JavaScript Module `/hacsfiles/pastel-ui/pastel-ui.js`. Se carichi ancora risorse delle vecchie card singole, leggi la [migrazione](docs/migration.md). I tipi Climate/Thermostat e Temperature & Humidity ritirati **non** tornano nella 1.0.

### Verifiche e limiti

I test automatici e la demo browser usano stati Home Assistant simulati. L'installazione HACS è stata verificata sul sistema del manutentore, ma la nuova card Christmas Tree non ha comandato un albero fisico. Le funzioni disponibili dipendono dall'integrazione. La copertura esatta è nelle [note sui test](docs/testing.md). Pastel UI è un progetto della comunità, non affiliato a Home Assistant.
# Pastel UI v1.11.1

## English

**Put a live elapsed time on any Pastel Button.** For a sleep button, choose the Home Assistant helper or sensor that reports the sleep state and enter the active state, such as `Sleeping`. The button then shows `02:16:05` and updates each second while that state remains active. If you already have a template sensor that calculates a duration, you can display its value instead. Each button's action, label, icon and colour remain independent. Existing configurations continue to work.

The visual editor now includes the optional time settings for each button. The [Button guide](docs/cards/button.md) gives a fictional example. The collection still has **104 card types**. Automated tests and the bundle build pass. Development was assisted by AI tools under maintainer review; [requests for improvements are welcome](CONTRIBUTING.md).

## Italiano

**Mostra il tempo trascorso su qualsiasi Pastel Button.** Per il pulsante della nanna, scegli l'aiutante o il sensore di Home Assistant che ne indica lo stato e scrivi lo stato attivo, per esempio `Nanna`. Il pulsante mostra così `02:16:05` e si aggiorna ogni secondo finché quello stato resta attivo. Se hai già un sensore template che calcola la durata, puoi mostrare direttamente il suo valore. Azione, nome, icona e colore di ogni pulsante restano indipendenti; le configurazioni esistenti continuano a funzionare.

L'editor visuale include le nuove impostazioni facoltative per ciascun pulsante. La [guida Button](docs/cards/button.md) contiene un esempio fittizio. La collezione resta a **104 tipi di card**. Test automatici e compilazione superati. Lo sviluppo è stato assistito da strumenti di IA sotto la revisione del manutentore; [richieste di migliorie sono benvenute](CONTRIBUTING.md).

---
