# Puntuación, Calibraciones y Análisis Forense

> Guía técnica sobre probabilidades de vivacidad documental, umbrales SOFT/REGULAR/HARD, aggregatedScore, decisionConfidence y el reporte opcional forensicAnalysis.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/vivacidad-documentos/puntuacion-y-analisis-forense/

Vivacidad de Documentos separa la **probabilidad calibrada de autenticidad** de los **umbrales de decisión** y de la **explicación forense cualitativa**, permitiendo a tu equipo de riesgo equilibrar conversión y prevención de fraude con precisión.

---

## 1. Semántica de puntuaciones y probabilidades

Cada pipeline habilitado entrega una **probabilidad de vivacidad** entre `0.0000` y `1.0000`:

- **`1.0000`** → Evidencia sólida de documento físico auténtico y sin alteraciones para esa prueba.
- **`0.0000`** → Evidencia sólida de ataque de presentación o manipulación para esa prueba.
- Dentro de `rawResponse.pipeline_results[]`, cada pipeline también incluye `fraud_probability`, complemento exacto de la vivacidad (`1 - liveness_probability`).

### Cómo aprueba o rechaza cada pipeline

Para cada pipeline habilitado `p`:

```text
pipeline_is_live(p) = (liveness_probability(p) >= threshold(calibration(p)))
```

### Cómo se calculan `isLive` y `aggregatedScore`

El sistema aplica **agregación por el eslabón más débil** entre los pipelines activos:

1. **`aggregatedScore`** es el **mínimo** de `liveness_probability` entre todos los pipelines habilitados (`Math.min(...)`), redondeado a 4 decimales.
2. **`isLive`** es `true` **únicamente si todos los pipelines habilitados cumplen o superan su umbral de calibración**.

> **INFO: Por qué se usa el mínimo y no un promedio**
Un documento que no es copia impresa (`0.97`) ni tiene texto editado (`0.95`), pero fue fotografiado de la pantalla de un celular (`0.14`), sigue siendo un fraude. Usar el mínimo garantiza que un ataque detectado nunca quede oculto por promedios altos en otras pruebas.

---

## 2. Niveles de calibración (`SOFT`, `REGULAR`, `HARD`)

Cada uno de los cuatro pipelines acepta su propia calibración independiente (`screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`):

| Calibración | Puntuación mínima (`isLive = true`) | Perfil de riesgo | Caso de uso recomendado |
| :--- | :--- | :--- | :--- |
| **`SOFT`** | `>= 0.35` | Mayor conversión, menor tasa de falsos rechazos | Onboarding masivo de consumo, cámaras móviles con poca luz o flujos con revisión manual en puntajes límite |
| **`REGULAR`** *(Predeterminado)* | `>= 0.50` | Balance entre conversión y detección de fraude | KYC general, marketplaces, economía colaborativa y onboarding regulado estándar |
| **`HARD`** | `>= 0.70` | Máxima exigencia antifraude | Banca, fintech/cripto, desembolsos de crédito de alto monto y cumplimiento estricto |

### Combinación de calibraciones por pipeline

Puedes mezclar niveles en una misma llamada, por ejemplo exigiendo `HARD` en manipulación digital y retrato mientras mantienes `REGULAR` o `SOFT` en pruebas sensibles a la cámara:

```json
{
  "image": "<base64-o-url-permitida>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "SOFT",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD"
}
```

> **NOTE: Alias retrocompatible**
Se acepta tanto `screenReplayCalibration` (canónico) como el alias histórico `sreenReplayCalibration`. Si se envían ambos, prevalece `screenReplayCalibration`.

---

## 3. Confianza calibrada (`decisionConfidence`)

Junto con las probabilidades, la respuesta incluye `decisionConfidence`:

```json
"decisionConfidence": {
  "screenReplay": 0.9412,
  "printedCopy": 0.8841,
  "portraitSubstitution": 0.9688,
  "digitalManipulation": 0.9521,
  "overall": 0.8841
}
```

- Cada valor (`0–1`) indica qué tan concluyente fue la evidencia visual (alto en capturas nítidas; más bajo ante desenfoque severo, destellos fuertes o recortes de baja resolución).
- `decisionConfidence.overall` es la confianza mínima entre todos los pipelines habilitados.

### Política recomendada de enrutamiento

Combina `isLive`, `aggregatedScore` y `decisionConfidence.overall` para decidir en tres vías:

| Condición | Acción recomendada |
| :--- | :--- |
| `isLive === true` **y** `decisionConfidence.overall >= 0.75` **y** sin advertencias críticas | **Aprobar automáticamente** — continuar a OCR / biometría / consulta oficial |
| `isLive === true` **y** (`decisionConfidence.overall < 0.75` **o** `aggregatedScore` dentro de `+0.10` del umbral) | **Revisión manual o nueva captura** — pedir una foto más clara o enviar a cola de revisión |
| `isLive === false` **y** `aggregatedScore < 0.30` | **Rechazar automáticamente** — ataque de presentación o falsificación clara |
| `isLive === false` **y** `aggregatedScore >= 0.30` | **Nueva captura o revisión** — caso límite; revisar `forensicAnalysis` o permitir 1 reintento |

---

## 4. Análisis Forense opcional con IA (`includeForensicReport: true`)

Envía `"includeForensicReport": true` para adjuntar el objeto estructurado **`forensicAnalysis`** con evidencia lista para analistas de fraude:

```json
"forensicAnalysis": {
  "summary": "La imagen presenta una cuadrícula de muaré horizontal y reflejo de marco de pantalla en el borde superior compatibles con la fotografía de un monitor LCD retroiluminado.",
  "suspiciousRegions": [
    {
      "region": "Borde superior derecho y marco",
      "finding": "Marco oscuro de monitor visible y brillo uniforme de retroiluminación",
      "severity": "HIGH"
    },
    {
      "region": "Fondo central de la tarjeta",
      "finding": "Cuadrícula diagonal repetitiva de subpíxeles RGB",
      "severity": "HIGH"
    }
  ],
  "visualIndicators": [
    "Patrón de muaré de subpíxeles LCD",
    "Marco de pantalla visible en borde superior",
    "Reflejo planar de retroiluminación"
  ],
  "recommendation": "REJECT"
}
```

### Campos del reporte forense

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `summary` | `string` | Explicación forense concisa de la evidencia visual (sin repetir datos personales sensibles del documento) |
| `suspiciousRegions` | `Array<{ region, finding, severity }>` | Zonas específicas del documento con hallazgos, clasificadas en `LOW`, `MEDIUM` o `HIGH` |
| `visualIndicators` | `string[]` | Lista corta de señales visuales observadas |
| `recommendation` | `"APPROVE" \| "REVIEW" \| "REJECT"` | Disposición sugerida para el equipo revisor |

### Costo, privacidad, latencia y tolerancia a fallos

- **Costo**: Incluido en tu tarifa estándar por pipeline (**$0.00** adicional).
- **Privacidad**: Se procesa sin retención en el servidor de la imagen ni del análisis.
- **Latencia**: Una evaluación estándar toma **~0.5–1.5 s**; activar `includeForensicReport: true` añade una segunda etapa secuencial llevando el tiempo total a **~5–6.5 s**. Configura un timeout cliente de al menos `15–30 s` cuando lo actives.
- **Fallo suave controlado**: Si la decisión de vivacidad tiene éxito pero la generación del reporte forense sufre un error transitorio (sin exceder el límite de 25 s), la API **responde `200 OK`** con todas las puntuaciones, asigna `forensicAnalysis: null` y añade `"FORENSIC_REPORT_UNAVAILABLE"` en `aggregateWarnings`.
