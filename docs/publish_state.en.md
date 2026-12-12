# Publish State Indicator

The **Publish State Indicator** is a List Transformer that displays the workflow status of an entity (e.g., Draft vs. Published) using a colored dot.
It replaces Sulu's own **Publish State Indicator** (which is hidden, but only in rows that use this transformer; other tables are not affected) and places it in its own column.

![img.png](img/publish_state_indicator.de.png)

---

## Usage (List XML)

It typically connects to a property like `publishedState`.

```xml
<property name="publishedState" translation="sulu_admin.state" visibility="yes">
    <transformer type="publish_state_indicator"/>
</property>
```

---

## Parameters

This transformer does not accept XML parameters.

## Configuration

Without settings the colors match Sulu's standard UI (green for published, yellow for draft and not published). In `config/packages/sulu_admin_extras.yaml`:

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

| Option | Default | Description |
|--------|---------|-------------|
| `enabled` | `true` | `false` shows no dots; Sulu then shows its own indicator again. |
| `draft_color` | `null` | CSS color of the second dot of a draft; `null` = Sulu's yellow. |
| `published_color` | `null` | CSS color of the published dot; `null` = Sulu's green. |
| `not_published_color` | `null` | CSS color of the not published dot; `null` = Sulu's yellow. |
| `enable_offset` | `false` | Indents the dots when there is no `ghost_locale_indicator` column next to them; rows with a ghost locale are not indented. |
| `offset_width` | `28` | Width of the indent in pixels. |