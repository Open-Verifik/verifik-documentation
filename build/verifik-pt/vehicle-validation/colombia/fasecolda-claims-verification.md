# Fasecolda — Sinistros (seguro)

> Consulte histórico de sinistros e reclamações Fasecolda para veículos na Colômbia.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/fasecolda-claims-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

Consulta o histórico de acidentes e sinistros de seguro (sinister) na base Fasecolda. Envie a placa colombiana como parâmetro de consulta plate.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa do veículo, sem espaços nem pontos. Example: `ABC123`. |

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
  "data": {
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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

- **Sinister** no path da API corresponde à terminologia colombiana de sinistros/reclamações.
- **Pérdida Menor Cuantía** indica sinistros de menor montante.
- Cada item pode incluir ID, data do acidente e tipo de cobertura.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Parâmetros de consulta: `plate`
