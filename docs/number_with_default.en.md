# Number With Default

The **Number With Default** Content Type is a standard number input field that allows defining a fallback value. If the field stays empty, the admin shows the default value and the website gets it from the resolver. It is not saved: an empty field stays empty, so a later different default also applies to older content.

![img.png](img/number_with_default.de.png)

---

## Usage (Form XML)

Use the `number_with_default` type in your property definitions.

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

## Parameters

| Name            | Type    | Default | Description |
|-----------------|---------|---------|-------------|
| `default_value` | numeric | `null`  | The value to use if the input is left empty. |
| `min`           | numeric | –       | Smallest allowed value. |
| `max`           | numeric | –       | Largest allowed value. |
| `step`          | numeric | –       | Step of the arrow keys. |

The field also takes decimal numbers (`step="0.5"` allows them with the arrow keys as well). An empty field shows the default in grey as placeholder ("Default: 10", translated de/en).