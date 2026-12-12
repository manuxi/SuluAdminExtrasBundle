# SuluAdminExtrasBundle

![JS tests](https://github.com/manuxi/SuluAdminExtrasBundle/actions/workflows/js-tests.yml/badge.svg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/manuxi/SuluAdminExtrasBundle/blob/main/LICENSE)
![GitHub Tag](https://img.shields.io/github/v/tag/manuxi/SuluAdminExtrasBundle)
![Github Release](https://img.shields.io/github/v/release/manuxi/SuluAdminExtrasBundle?color=116ea3)
![Supports Sulu 3.0 or later](https://img.shields.io/badge/%20Sulu->=3.0-0088cc?color=00b2df)

Was sich in jeder Version geändert hat: [CHANGELOG.md](CHANGELOG.md) (auf Englisch).

Ein Bundle für **Sulu CMS**, das nützliche Tools wie **Content Types** (Formularfelder) und **List Transformers** (Visualisierungen) zur Admin-Oberfläche hinzufügt.

Dieses Bundle kombiniert und modernisiert Funktionen der ehemaligen `SuluContentTypesBundle` und `SuluTweaksBundle` für Sulu 3.0.

[🇬🇧 Read English](README.md) | **Deutsch**

---

## 📚 Funktionen & Dokumentation

Detaillierte Dokumentationen für jedes Feature befinden sich im `docs/` Ordner:

### Property Types (Formularfelder)
*   **[Color Select](docs/color_select.de.md)** - Farbauswahl mit visueller Vorschau (Liste: [Type Color](docs/type_color.de.md), s.u.)
*   **[Number With Default](docs/number_with_default.de.md)** - Zahl mit `default_value`-Unterstützung
*   **[Slider Range](docs/slider_range.de.md)** - Schieberegler
*   **[Star Rating](docs/star_rating.de.md)** - Auswahlfeld für Sternebewertung
*   **[DateTime Start / End](docs/datetime_start_end.de.md)** - Verlinkte Date-Time-Picker mit auto End-Zeit, Validierung von Öffnungszeiten und "Freie-Zeit-Finder"
*   **[DateTime With Default](docs/datetime_with_default.de.md)** - Date-Time-Picker mit `default_value`-Unterstützung
*   **[Öffnungszeiten](docs/business_hours.de.md)** - Wochenplan mit Zeitfenstern, Pausen und Kopierfunktion
*   **[Feiertage](docs/public_holidays.de.md)** - Feiertags-Manager mit Nager.Date-API-Integration
*   **[Ferien](docs/holiday_dates.de.md)** - Betriebsferien und Schließungszeiten mit Unterstützung wiederkehrender Daten
*   **[Single Contact Autocomplete](docs/single_contact_autocomplete.de.md)** - Einzel-Kontakt-Select mit Autocomplete-Funktion
*   **[Media Picker](docs/media_picker.de.md)** - Große Bildvorschau, Klick öffnet Auswahl aus der Mediathek oder Upload, behebt die fehlende Vorschau von `single_media_upload`
*   **[Icon Selection](docs/icon_selection.de.md)** - echte Vorschau + Auswahl-Overlay für Sulus eigenes `single_icon_selection`-Feld, Twig-Funktion `sulu_icon()`, Property-Resolver
*   **[Line Break](docs/line_break.de.md)** - beginnt im Admin-Formular eine neue Zeile, per `visibleCondition` steuerbar
*   **[Block-Vorschau](docs/block_preview.de.md)** - zugeklappte Blöcke zeigen Kontakte, Organisationen, Formulare, Links, Auswahlen und verschachtelte Listen statt leer zu wirken

### List Transformers (Listenansicht)
*   **[Percent Bar](docs/percent_bar.de.md)** - Prozentbalken
*   **[Publish State](docs/publish_state.de.md)** - Anzeige Veröffentlichungsstatus in eigener Spalte (Standard wird ausgeblendet)
*   **[Ghost Locale](docs/ghost_locale.de.md)** - Sprachstatus in eigener Spalte (Standard wird ausgeblendet)
*   **[Type Color](docs/type_color.de.md)** - Farbanzeige  (Form: [Color Select](docs/color_select.de.md), s.o.)
*   **[Star Rating](docs/star_rating.de.md)** - Sternebewertung
*   **[Color Dot](docs/color_dot.de.md)** - Farbiger Kreis aus Hex-Wert zur schnellen visuellen Identifikation in Listen
*   **[Status Switcher](docs/status_switcher.de.md)** - Interaktiver Inline-Status-Umschalter mit Dropdown zum direkten Ändern des Entity-Status

### Sonstiges
*   **[Collapsible Sections](docs/collapsible_sections.de.md)** - Aufklappbare Formular-Sektionen im Admin UI (hacky)
*   **[AddNewToolbarAction](docs/add_new_toolbar_action.de.md)** - "Neu"-Button in Action-Toolbar eines Elements

---

## 🚀 Installation

**Voraussetzung:** Sulu CMS 3.0+

### 1. Installation über Composer
```bash
composer require manuxi/sulu-admin-extras-bundle
```

### 2. Bundle registrieren
Bundle in `config/bundles.php` hinzufügen:
```php
return [
    Manuxi\SuluAdminExtrasBundle\SuluAdminExtrasBundle::class => ['all' => true],
];
```

### 3. Backend-Routen importieren
Das interaktive Feld `public_holidays` verwendet serverseitige Proxy-Endpunkte. Die Bundle-Routen müssen in `config/routes_admin.yaml` importiert werden:

```yaml
SuluAdminExtrasBundle:
    resource: '@SuluAdminExtrasBundle/Resources/config/routes.yaml'
```

Dadurch werden `/admin/api/public-holidays/countries`, `/subdivisions/{countryCode}` und `/fetch` registriert. Ohne diesen Import wird das JavaScript-Feld geladen, seine API-Aufrufe liefern jedoch 404.

### 4. Admin Assets einrichten
Damit die JavaScript-Komponenten im Sulu Admin geladen werden, müssen die Asset-Konfiguration des Projekts angepasst werden.

**A) `assets/admin/package.json` anpassen**
Datei `assets/admin/package.json` im Projekt-Root öffnen. Folgende Abhängigkeit hinzufügen:

```json
{
  "dependencies": {
    "sulu-admin-extras-bundle": "file:../../vendor/manuxi/sulu-admin-extras-bundle/src/Resources"
  }
}
```

**B) `assets/admin/app.js` anpassen**
`assets/admin/app.js` (oder `index.js`) öffnen und das Bundle importieren:

```javascript
import 'sulu-admin-extras-bundle';
```

**C) Installieren & Bauen**
Folgende Befehle ausführen, um die Admin-Assets neu zu kompilieren:
```bash
cd assets/admin
npm install
npm run build
```

### Kompatibilität mit anderen Sulu-Admin-Bundles

Ein Sulu-Feldschlüssel darf nur durch ein JavaScript-Bundle registriert werden. Insbesondere darf in einem Projekt mit diesem Bundle das JavaScript von `sulu-testimonials-bundle` **nicht zusätzlich** importiert werden: Beide Bundles registrieren `star_rating`, wodurch der Sulu Admin nach dem Login mit folgendem Fehler hängen bleibt:

```text
Error: The key "star_rating" has already been used for another field
```

`sulu-admin-extras-bundle` bleibt damit die einzige JavaScript-Quelle für die gemeinsamen Sternebewertungsfelder. Das TestimonialsBundle kann weiterhin für serverseitige Routen, Controller, Templates und Entities installiert und verwendet werden.

---

## ⚙️ Konfiguration
Das Bundle lädt seine Standardwerte selbst (`src/Resources/config/default.yaml`, Paletten inklusive). Für Änderungen `config/packages/sulu_admin_extras.yaml` anlegen und nur die Schlüssel eintragen, die abweichen sollen, zum Beispiel:
```yaml
sulu_admin_extras:
    publish_state_indicator:
        enable_offset: true
```

Siehe [docs](docs/) für detaillierte Konfigurationsoptionen.

## 🧩 JavaScript-Schnittstelle

Neben den Transformern und Feldtypen (siehe `export` in `src/Resources/js/index.js`) bringt das Bundle einen Drawer mit, der von rechts hereinfährt. Er steht als `window.suluAdminExtras.Drawer`, `.drawerStore` und `.drawerRegistry` bereit oder als Import aus `sulu-admin-extras-bundle`:

```javascript
import {drawerRegistry, drawerStore} from 'sulu-admin-extras-bundle';

// eine React-Komponente, die die props und onClose bekommt
drawerRegistry.add('my_details', MyDetails);

// öffnen und schließen
drawerStore.openDrawer('my_details', {id: 42});
drawerStore.closeDrawer();
```

Den Drawer selbst (`<Drawer />`) bindet das Bundle nicht ein; er wird einmal in der View gerendert, die ihn nutzt.
