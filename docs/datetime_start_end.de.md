# DateTime Start / End

Ein verknüpftes Paar von Datum-Zeit-Pickern für Terminplanungs-Szenarien. `datetime_start` kann die Endzeit automatisch berechnen, Vorgabewerte von einer API laden und gegen Geschäftszeiten prüfen. `datetime_end` prüft, dass die Endzeit nicht vor der Startzeit liegt.

Beide erweitern `AbstractDateTime`, das einen Sulu-DatePicker mit Datum + Zeit-Format und `default_value`-Unterstützung über `schemaOptions` bereitstellt.

![datetime_start_end](img/datetime_start_end.normal.de.png)
![datetime_start_end](img/datetime_start_end.warning.de.png)
![datetime_start_end](img/datetime_start_end.error.de.png)

---

## Verwendung in XML-Formularen

```xml
<property name="start" type="datetime_start" mandatory="true" colspan="6">
    <meta>
        <title lang="de">Start</title>
        <title lang="en">Start</title>
    </meta>
    <params>
        <param name="step" value="15"/>
        <param name="end_date_field" value="end"/>
        <param name="default_duration" value="15"/>
        <param name="auto_update" value="always"/>
        <param name="defaults_api_url" value="/admin/api/appointment-settings/defaults"/>
        <param name="validate_time_url" value="/admin/api/appointment-settings/validate-time"/>
    </params>
</property>

<property name="end" type="datetime_end" mandatory="true" colspan="6">
    <meta>
        <title lang="de">Ende</title>
        <title lang="en">End</title>
    </meta>
    <params>
        <param name="step" value="15"/>
        <param name="start_date_field" value="start"/>
    </params>
</property>
```

---

## Funktionen

### datetime_start

- **Automatische Endzeit**: Bei Änderung des Starts wird das End-Feld automatisch auf `Start + default_duration` gesetzt
- **Vorgabewerte**: Ist `defaults_api_url` gesetzt und das Feld leer, lädt es beim Öffnen Start, Ende und Ressource von dort
- **Geschäftszeiten-Validierung**: Ist `validate_time_url` gesetzt, prüft es jeden Start über diesen Endpunkt
- **Minuten-Schrittweite**: Konfigurierbar über `step`-Parameter (Standard: 15 Minuten)
- **Warnhinweis**: Zeigt eine gelbe Warnung an, wenn die gewählte Zeit außerhalb der Geschäftszeiten liegt

### datetime_end

- **Start-Validierung**: Vergleicht gegen das verknüpfte Start-Feld und zeigt einen Fehler, wenn Ende vor Start liegt
- **Minuten-Schrittweite**: Konfigurierbar über `step`-Parameter (Standard: 1 Minute)
- **Fehlermeldung**: Zeigt eine rote Fehlermeldung über `translate('sulu_admin_extras.errors.start_after_end')`

---

## Schema-Optionen

### datetime_start

| Parameter | Typ | Standard | Beschreibung |
|-----------|-----|----------|--------------|
| `step` | `integer` | `15` | Minuten-Schrittweite für den Zeitpicker |
| `end_date_field` | `string` | `'end'` | Name des End-Datum-Feldes für Auto-Update und Vorgabewerte |
| `resource_field` | `string` | `'resource'` | Name des Feldes, das `defaultResource` aus den Vorgabewerten bekommt |
| `default_duration` | `integer` | `15` | Dauer in Minuten für die automatische Endzeit |
| `auto_update` | `string` | `'always'` | Wann Auto-Update: `'always'`, `'initial'` (nur wenn Ende leer), `'never'` |
| `defaults_api_url` | `string` | — | API-Endpunkt-URL zum Laden der Standard-Start-/Endzeiten |
| `validate_time_url` | `string` | — | API-Endpunkt-URL zur Validierung von Zeitfenstern, gibt `{valid: boolean, strict: boolean}` zurück |
| `default_value` | `string` | — | Standard-Datetime im Format `YYYY-MM-DDTHH:mm:ss` (geerbt von AbstractDateTime) |

### datetime_end

| Parameter | Typ | Standard | Beschreibung |
|-----------|-----|----------|--------------|
| `step` | `integer` | `1` | Minuten-Schrittweite für den Zeitpicker |
| `start_date_field` | `string` | `'start'` | Name des Start-Datum-Feldes zur Validierung |
| `default_value` | `string` | — | Standard-Datetime im Format `YYYY-MM-DDTHH:mm:ss` (geerbt von AbstractDateTime) |

---

## Datenformat

Beide Felder speichern ihren Wert als ISO-String:

```
2026-03-15T14:30:00
```

Format: `YYYY-MM-DDTHH:mm:ss`

---

## Geschäftszeiten-Validierung (datetime_start)

Bei konfigurierten `defaults_api_url` und `validate_time_url` wird die Komponente:

1. Ist das Feld leer, `defaults_api_url` per GET abfragen. Die Antwort `{start, end, defaultResource}` (alle optional) setzt den Start, das Feld aus `end_date_field` und das Feld aus `resource_field`
2. Jeden Start an `validate_time_url` schicken, als `?datetime=YYYY-MM-DDTHH:mm:ss`. Die Antwort ist `{valid: boolean, strict: boolean}`
3. Eine gelbe Warnung anzeigen, wenn die gewählte Zeit außerhalb der Geschäftszeiten liegt (nicht-strikt), oder einen roten Fehler, der das Speichern verhindert (strikt)

---

## Komponenten

| Datei | Beschreibung |
|-------|--------------|
| `AbstractDateTime.js` | Basisklasse mit DatePicker, Default-Wert-Handling und `afterChange()`-Hook |
| `DateTimeStart.js` | Erweitert AbstractDateTime um Geschäftszeiten-Validierung und Auto-Endzeit |
| `DateTimeEnd.js` | Erweitert AbstractDateTime um Start-vor-Ende-Validierung |