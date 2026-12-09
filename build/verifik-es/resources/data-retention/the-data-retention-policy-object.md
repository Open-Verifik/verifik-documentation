# El objeto Política de Retención

> Define duración de almacenamiento, modos y comportamiento de purga para los distintos tipos de datos KYC

> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/the-data-retention-policy-object/
### Descripción general

El objeto Política de Retención representa las reglas de almacenamiento aplicadas a tu cuenta, proyectos o flujos de proyecto. Define si las imágenes y datos KYC se conservan indefinidamente, durante un plazo específico o se eliminan tras la verificación.

### Atributos

#### `mode`
**Tipo:** String · **Valores:** `"store"` | `"ephemeral"` | `"none"` · **Predeterminado:** `"store"`

Modo de almacenamiento principal. Cuando se define en la raíz, actúa como valor predeterminado para los subtipos.

#### `types`
**Tipo:** Object · **Requerido:** Sí

Reglas granulares por tipo de medio o dato:

- **`types.documentImages`**: Fotos del frente y reverso del documento.
- **`types.faceImages`**: Fotografías faciales y selfies capturadas en biometría.
- **`types.ocrExtraction`**: Texto estructurado extraído del documento.
- **`types.documentLiveness`**: Capturas de inclinación y prueba de vivacidad del documento.

Cada subobjeto contiene:
* `mode` (String): `"store"` | `"ephemeral"` | `"none"`
* `retentionHours` (Number | null): Horas durante las cuales conservar los archivos. `null` u omitido conserva hasta eliminación manual.

#### `webhookHoldHours`
**Tipo:** Number · **Predeterminado:** `24` · **Mínimo:** `24` · **Máximo:** `72`

Ventana de seguridad en horas durante la cual los datos en modo `ephemeral` o `none` permanecen disponibles para garantizar reintentos de webhooks antes del borrado.

#### `allowManualDelete`
**Tipo:** Boolean · **Predeterminado:** `true`

Indica si administradores y clientes API autorizados pueden ejecutar rutas de supresión manual.

---

### Ejemplo de objeto

```json
{
  "mode": "store",
  "types": {
    "documentImages": {
      "mode": "store",
      "retentionHours": 720
    },
    "faceImages": {
      "mode": "ephemeral",
      "retentionHours": null
    },
    "ocrExtraction": {
      "mode": "store",
      "retentionHours": null
    },
    "documentLiveness": {
      "mode": "none",
      "retentionHours": null
    }
  },
  "webhookHoldHours": 24,
  "allowManualDelete": true
}
```
