# SIMIT — Consulta geral por placa

> Dados completos do SIMIT por placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/general-query-of-simit-by-license-plate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/consultar/placa`

Este serviço permite obter multas e infrações associadas a uma placa na Colômbia. The response includes comprehensive details about each citation, such as the type of infraction, the fine amount, and the current status of the citation.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a consultar, sem espaços ou pontos. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "value": {
    "value": {
      "data": {
        "multas": [
          {
            "infractor": {
              "tipoDocumento": "Cédula",
              "numeroDocumento": "123456789",
              "nombre": "C**",
              "apellido": "B**",
              "idTipoDocumento": 1
            },
            "valor": 344730,
            "placa": "RDL805",
            "infracciones": [
              {
                "codigoInfraccion": "C35",
                "descripcionInfraccion": "No realizar la revisión técnico-mecánica en el plazo legal establecido o cuando el vehiculo no se encuentre en adecuadas condiciones técnico-mecánicas o de emisión de gases, aun cuando porte los certificados correspondientes.",
                "valorInfraccion": 344730
              }
            ],
            "valorPagar": 344730,
            "departamento": "Cundinamarca",
            "organismoTransito": "Ricaurte",
            "fechaComparendo": "23/02/2016 00:00:00",
            "fechaResolucion": "12/12/2022",
            "numeroComparendo": "25612001000012662173",
            "estadoComparendo": "Pendiente"
          }
        ],
        "cursos": [
          {
            "numeroMulta": "00001234",
            "fechaCurso": "21/12/2011",
            "numeroCurso": "60462",
            "ciudadRealizacion": "Medellin",
            "centroInstruccion": "CIA AL INFRACTOR DE TRANSITO",
            "estado": "No aplicado",
            "certificado": "60462"
          }
        ],
        "acuerdosPago": [
          {
            "resolucion": "324",
            "fechaResolucion": "16/02/2018",
            "estado": "Acuerdo de pago",
            "valorAcuerdo": 837716,
            "pendiente": 837716,
            "totalPagar": 837716,
            "secretaria": "Jamundi",
            "departamento": "Valle del Cauca"
          }
        ],
        "totalMultasPagar": 31,
        "cantMultasPagar": 0,
        "totalAcuerdosPagar": 11,
        "cantAcuerdosPagar": 0
      },
      "signature": {
        "message": "Certified by Verifik.co",
        "dateTime": "August 31, 2022 4:16 PM"
      }
    }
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
  "message": "missing plate"
}
```

### Notas

- Serviço SIMIT completo: multas, cursos e acordos de pagamento por veículo.
- "Multas" contém os detalhes das infrações de trânsito associadas à placa do veículo.
- "Cursos" mostra os cursos de educação no trânsito relacionados às infrações do veículo.
- "AcuerdosPago" mostra os acordos de pagamento de multas pendentes.
- Os valores são informados em pesos colombianos (COP).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/consultar/placa
```

- Parâmetros de consulta: `plate`
