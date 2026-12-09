# Publish State Indicator (Statusanzeige)

Der **Publish State Indicator** ist ein List Transformer, der den Workflow-Status einer Entität (z.B. Entwurf vs. Veröffentlicht) mittels eines farbigen Punktes darstellt.
Er ersetzt den Sulu-eigenen **Publish State Indicator** (dieser wird ausgeblendet, aber nur in Zeilen, in denen der Transformer eingesetzt wird; andere Tabellen bleiben unverändert) und platziert ihn in einer eigenen Spalte.

![img.png](img/publish_state_indicator.de.png)

---

## Verwendung (Listen XML)

Er wird typischerweise mit einer Eigenschaft wie `publishedState` verbunden.

```xml
<property name="publishedState" translation="sulu_admin.state" visibility="yes">
    <transformer type="publish_state_indicator"/>
</property>
```

---

## Parameter

Dieser Transformer akzeptiert keine XML-Parameter.

## Konfiguration

Ohne Einstellungen entsprechen die Farben dem Sulu-Standard (Grün für Veröffentlicht, Gelb für Entwurf und Nicht veröffentlicht). In `config/packages/sulu_admin_extras.yaml`:

```yaml
sulu_admin_extras:
    publish_state_indicator:
        enabled: true
        draft_color: '#ffc107'
        published_color: '#198754'
        not_published_color: '#6c757d'
        enable_offset: false
        offset_width: 28
```

| Option | Standard | Beschreibung |
|--------|----------|--------------|
| `enabled` | `true` | `false` zeigt keine Punkte; Sulu zeigt dann wieder seinen eigenen Indikator. |
| `draft_color` | `null` | CSS-Farbe des zweiten Punkts bei einem Entwurf; `null` = Sulus Gelb. |
| `published_color` | `null` | CSS-Farbe des Punkts für Veröffentlicht; `null` = Sulus Grün. |
| `not_published_color` | `null` | CSS-Farbe des Punkts für Nicht veröffentlicht; `null` = Sulus Gelb. |
| `enable_offset` | `false` | Rückt die Punkte ein, wenn keine eigene Spalte `ghost_locale_indicator` daneben steht; Zeilen mit Ghost-Sprache bleiben ohne Einzug. |
| `offset_width` | `28` | Breite des Einzugs in Pixeln. |