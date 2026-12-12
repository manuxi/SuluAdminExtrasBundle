# Number With Default (Zahl mit Standardwert)

Der Content Type **Number With Default** ist ein Standard-Zahleingabefeld, das die Definition eines Fallback-Wertes ermöglicht. Bleibt das Feld leer, zeigt der Admin den Standardwert an, und die Website bekommt ihn vom Resolver. Gespeichert wird er nicht: ein leeres Feld bleibt leer, ein späterer anderer Standardwert gilt also auch für ältere Inhalte.

![img.png](img/number_with_default.de.png)

---

## Verwendung (Formular XML)

Verwenden des Typs `number_with_default` als Property.

```xml
<property name="priority" type="number_with_default">
    <meta>
        <title lang="en">Priority</title>
        <title lang="de">Priorität</title>
    </meta>
    <params>
        <param name="default_value" value="10"/>
    </params>
</property>
```

---

## Parameter

| Name            | Typ     | Standard | Beschreibung |
|-----------------|---------|----------|--------------|
| `default_value` | Zahl    | `null`   | Der Wert, der verwendet wird, wenn das Eingabefeld leer bleibt. |
| `min`           | Zahl    | –        | Kleinster erlaubter Wert. |
| `max`           | Zahl    | –        | Größter erlaubter Wert. |
| `step`          | Zahl    | –        | Schrittweite der Pfeiltasten. |

Das Feld nimmt auch Dezimalzahlen an (`step="0.5"` erlaubt sie auch über die Pfeiltasten). Ein leeres Feld zeigt den Standardwert grau als Platzhalter („Standard: 10“, übersetzt de/en).