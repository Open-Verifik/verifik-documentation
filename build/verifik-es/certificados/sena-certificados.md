# Colombia — Certificados SENA

> Verifica registros de formación y certificación del SENA (Servicio Nacional de Aprendizaje) mediante GET /v2/co/sena/certificados.
> Canonical docs: https://docs.verifik.co/verifik-es/certificados/sena-certificados/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sena/certificados`

GET con parámetros de consulta únicamente.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Uno de CC, TI, CE, PA, RC, PEP. |
| `documentNumber` | `string` | Yes | — | Número de documento sin espacios ni puntuación. Example: `1234567890`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "record": "1",
      "title": "TÉCNICO EN SISTEMAS",
      "type": "TITULO",
      "program": "ANALISIS Y DESARROLLO DE SOFTWARE",
      "certificationDate": "15/06/2019",
      "certificationSignature": "SIG-EJEMPLO",
      "certificateDownload": "https://certificados.sena.edu.co/CertificadoDigital/cert-ejemplo.pdf"
    }
  ],
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, NIT]"
}
```

Este endpoint devuelve **registros de formación y certificación del SENA** (Servicio Nacional de Aprendizaje) para una persona en Colombia, obtenidos del portal oficial de certificados digitales del SENA. Cada fila describe el título del programa, el tipo de certificación, la fecha de expedición y un enlace para descargar el certificado digital cuando esté disponible.

Úselo para **verificación laboral**, **validación de competencias** y **cumplimiento educativo** cuando este registro esté permitido.

## Qué devuelve esta API

- Un **arreglo de filas de certificados** en **`data`**, con campos como **`record`**, **`title`**, **`type`**, **`program`**, **`certificationDate`**, **`certificationSignature`** y **`certificateDownload`**
- Una respuesta **firmada** por Verifik

## Características

- **Tipos de documento**: **CC**, **TI**, **CE**, **PA**, **RC**, **PEP**
- Parámetros de consulta **GET**
- Devuelve **varias filas de certificados** cuando la persona tiene más de un registro SENA

## Casos de uso

- Verificación de **competencias técnicas** y **formación profesional**
- **Debida diligencia** del empleador e incorporación de **contratistas**
- **Cumplimiento educativo** para roles que exigen credenciales SENA

### Notas

- Cuando el SENA reporta **sin certificados** para el documento, la integración puede devolver **404** (mensaje upstream: *“No se ha encontrado certificados”*).
- **Modo sandbox**: use `documentNumber` **`10000001`**–**`10000010`** para filas de ejemplo fijas; **`90040401`** devuelve **404**.
- El validador de ruta acepta actualmente **`CC`** y **`NIT`** en la capa de middleware; otros tipos listados en el catálogo pueden depender del soporte del portal SENA.
- La **disponibilidad** del portal SENA y el manejo de **captcha** dependen del entorno; las interrupciones pueden devolver errores **5xx**.
- Trate los resultados como **datos personales / educativos** según la ley colombiana y sus políticas.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/sena/certificados
```

- Query params: `documentType`, `documentNumber`
