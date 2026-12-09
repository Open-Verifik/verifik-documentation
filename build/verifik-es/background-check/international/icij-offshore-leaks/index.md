# ICIJ — Base de Datos de Filtraciones Offshore Leaks

> Consulta de más de 810,000 entidades, intermediarios, directores y beneficiarios vinculados a paraísos fiscales en las investigaciones globales del ICIJ (Panama Papers, Pandora Papers, Paradise Papers y Bahamas Leaks).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/icij-offshore-leaks/

### Endpoint

**GET** `https://api.verifik.co/v2/offshore-leaks`

Consulta de más de 810,000 entidades, intermediarios, directores y beneficiarios vinculados a paraísos fiscales en las investigaciones globales del ICIJ (Panama Papers, Pandora Papers, Paradise Papers y Bahamas Leaks).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Yes | — | Nombre completo de la persona natural, firma intermediaria o sociedad offshore a verificar (ej. "Mossack Fonseca & Co" o "Vladimir Putin"). |

### Example Query

```json
{
  "fullName": "Mossack Fonseca & Co"
}
```

### Sample Responses

#### 200 (Coincidencia en Filtraciones Offshore)

```json
{
  "data": {
    "fullName": "MOSSACK FONSECA & CO",
    "firstName": "MOSSACK",
    "lastName": "FONSECA & CO",
    "arrayName": [
      "MOSSACK",
      "FONSECA",
      "CO"
    ],
    "foundInOffshoreLeaks": true,
    "details": {
      "id": "11000001",
      "name": "MOSSACK FONSECA & CO. (B.V.I.) LIMITED",
      "score": 100,
      "types": [
        "Intermediary",
        "Officer"
      ],
      "link": "https://offshoreleaks.icij.org/nodes/11000001",
      "matches": [
        {
          "id": "11000001",
          "name": "MOSSACK FONSECA & CO. (B.V.I.) LIMITED",
          "match": true,
          "type": "Intermediary",
          "jurisdiction": "British Virgin Islands"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin Registros Offshore / Limpio)

```json
{
  "data": {
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInOffshoreLeaks": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Nombre Faltante)

```json
{
  "error": {
    "message": "The fullName parameter is required",
    "code": "MISSING_REQUIRED_PARAMETER"
  }
}
```

El endpoint de **Offshore Leaks (ICIJ)** conecta con la base de datos pública global coordinada por el **Consorcio Internacional de Periodistas de Investigación (ICIJ)**, la cual abarca más de 810,000 entidades corporativas, fideicomisos, fundaciones de interés privado, intermediarios financieros y accionistas incorporados en más de 50 jurisdicciones de secreto financiero y baja o nula tributación.

Esta base de datos integra las mayores filtraciones documentales financieras de la historia moderna:
- **Panama Papers** (Mossack Fonseca)
- **Pandora Papers** (14 firmas proveedoras de servicios corporativos)
- **Paradise Papers** (Appleby y Asiaciti Trust)
- **Bahamas Leaks** y **Offshore Leaks** original.

---

## Casos de Uso

- **Detección de Estructuras Corporativas Opacas y UBO:** Identificación de accionistas ocultos, testaferros y directores nominales en sociedades extraterritoriales.
- **Debida Diligencia Fiscal y Tributaria:** Mitigación de riesgos de evasión fiscal, transferencias artificiales de precios y ocultamiento patrimonial.
- **Monitoreo de Reputación y Cumplimiento:** Identificación de clientes o ejecutivos expuestos en investigaciones periodísticas de alto impacto mediático y judicial.

---

## Perfiles de Prueba Sandbox

En ambiente Sandbox (`sandbox.verifik.co` o modo sandbox activo), puedes utilizar los siguientes perfiles de prueba:

| Nombre | Comportamiento en Sandbox |
| :--- | :--- |
| `"Mossack Fonseca & Co"` | Retorna coincidencia en la base de datos de intermediarios offshore (`foundInOffshoreLeaks: true`). |
| `"Mateo Verifik"` | Retorna sin coincidencias en registros o filtraciones offshore (`foundInOffshoreLeaks: false`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/offshore-leaks
```

- Query params: `fullName`
