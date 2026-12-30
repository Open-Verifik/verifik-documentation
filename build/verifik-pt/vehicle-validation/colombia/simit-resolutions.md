# SIMIT - Resoluções

> Serviço de resoluções de infrações de trânsito SIMIT
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/simit-resolutions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/resoluciones`

O serviço de Resoluções do SIMIT fornece acesso a informações detalhadas sobre resoluções de infrações de trânsito de uma pessoa ou empresa específica na Colômbia. Este serviço retorna dados como o nome do infrator, o status da resolução, a data da resolução e o valor devido.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parâmetros válidos: CC, PA, CE, TI, RC. |
| `documentNumber` | `string` | Yes | — | Número do documento a ser consultado, sem espaços ou pontos. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "resoluciones": [
      {
        "estadosResoluciones": "Pendiente de pago",
        "fechaComparendo": "20190503",
        "fechaResolucion": "20191001",
        "nombresInfractores": "PEPE SALGADO",
        "NúmeroComparendo": "99999999000000000936",
        "resoluciones": "S709332197",
        "secretarias": "Barrancabermeja",
        "total": "146770.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 4:09 PM"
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
  "message": "missing documentType. missing documentNumber"
}
```

### Observações

- As Resoluções do SIMIT são decisões oficiais sobre infrações de trânsito.
- O status "Pendiente de pago" indica que a resolução está pendente de pagamento.
- Os números de resolução são usados para rastrear decisões administrativas específicas.
- Os valores são informados em pesos colombianos (COP).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/resoluciones
```

- Parâmetros de consulta: `documentType`, `documentNumber`
