# Recuperar Detalles de un Proceso Legal por Número

> Obtener información integral sobre un proceso legal específico en Colombia usando su número de proceso (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-es/legal/recuperar-detalles-proceso-legal-por-numero/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso`

Agregue processNumber como último segmento de ruta (por ejemplo GET …/rama/proceso/11001400301220098008000). Suele ser el llaveProceso devuelto por Procesos legales colombianos. La respuesta incluye metadatos del proceso, sujetos (subjects) y actuaciones (actions).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | Parámetro de ruta: id del proceso judicial (mín. 7 caracteres, sin espacios). Suele copiarse de llaveProceso en el listado. |

### Sample Responses

#### 200

```json
{
  "data": {
    "actions": [
      {
        "actuacion": "XXXXXX XXXXX",
        "anotacion": "ARCHIVO FEBRERO DE 2014.PAQUETE 285.",
        "cant": "8",
        "codRegla": "00                              ",
        "consActuacion": "8",
        "conDocumentos": false,
        "fechaActuacion": "2014-02-10T00:00:00",
        "fechaFinal": "string",
        "fechaInicial": "string",
        "fechaRegistro": "2014-02-10T00:00:00",
        "idRegActuacion": "12345678",
        "llaveProceso": "11001310300520130078000"
      }
    ],
    "details": {
      "claseProceso": "Divisorios",
      "contenidoRadicacion": "ESCRITURA",
      "despacho": "JUZGADO 005 CIVIL DEL CIRCUITO DE BOGOTÁ ",
      "esPrivado": false,
      "fechaConsulta": "2021-12-17T15:53:20.15",
      "fechaProceso": "2013-11-28T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "12345678987654321",
      "ponente": "XXXX XXXX XXX XXXX",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Archivo",
      "ultimaActualizacion": "2021-12-16T18:27:25.95"
    },
    "processNumber": "18738473",
    "subjects": [
      {
        "cant": "2",
        "esEmplazado": false,
        "idRegSujeto": "15775331",
        "identificacion": "string",
        "nombreRazonSocial": "XXXX XXXX XXXX XXXX",
        "tipoSujeto": "Demandante"
      }
    ]
  },
  "signature": {
    "dateTime": "August 30, 2022 1:26 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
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
  "message": "\"processNumber\" length must be at least 7 characters long"
}
```

## Características

- **Detalle del expediente**: Despacho, tipo de asunto, clase y fechas desde Rama Judicial.
- **Sujetos procesales**: Partes cuando la fuente las expone.
- **Actuaciones**: Historial de actuaciones con anotaciones.

## Casos de Uso

- **Seguimiento**: Consultar un `llaveProceso` conocido tras listar procesos.
- **Debida diligencia**: Obtener datos estructurados de un expediente por número.

### Notas

- **`processNumber`** va en la **ruta**, no en query (en exploradores puede mostrarse como campo `processNumber`).
- **409** suele indicar `processNumber` ausente o inválido (por ejemplo, menos de 7 caracteres).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/proceso
```

- Query params: `processNumber`
