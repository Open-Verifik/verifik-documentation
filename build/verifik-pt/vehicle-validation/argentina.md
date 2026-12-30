# 🇦🇷 Argentina — veículo

> Consulte informações de veículos na Argentina pela placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/argentina/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/vehicle`

Consulte um veículo argentino com plate. Retorna detalhes e registro para verificação de veículos e conformidade.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Formato Mercosur AA-123-BB (envie AA123BB, sem espaços ou pontos). |

### Example Query

```json
{
  "plate": "AA123BB"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "HERMANN",
    "codeRegistrySectional": "2097",
    "isPlateMercosur": "true",
    "model": "FURGON",
    "plate": "AA123BB",
    "recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",
    "registrationDenomination": "CAPITAL FEDERAL N° 097",
    "registrationLocality": "CABA",
    "registrationProvince": "",
    "type": "MOTOVEHICULO",
    "version": "S.FP.3E.98 2+1",
    "year": "2021"
  },
  "signature": {
    "dateTime": "October 10, 2025 6:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "2SJOD"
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

O serviço de informações de veículos na Argentina fornece detalhes de veículos registrados pela placa, incluindo marca, modelo, ano, motor e dados de registro.

### Serviços relacionados de veículos na Argentina

- [Argentina Veículo v3](/verifik-pt/vehicle-validation/argentina/vehicle-v3) retorna identificadores do veículo, status da apólice ativa e dados da ficha técnica quando disponíveis.
- [Buenos Aires — Infrações de trânsito](/verifik-pt/vehicle-validation/argentina/buenos-aires-traffic-infractions) consulta registros de infrações de trânsito por placa.
- [Buenos Aires — Inspeção técnica](/verifik-pt/vehicle-validation/argentina/buenos-aires-technical-inspection) consulta o histórico VTV por placa.
- [Argentina RTO](/verifik-pt/vehicle-validation/argentina/rto) consulta registros de inspeção RTO por placa.

## Casos de uso

- **Seguros**: confirmar detalhes do veículo
- **Concessionárias**: validar informações antes da compra
- **Gestão de frota**: gerenciar informações de veículos
- **Conformidade**: confirmar registro e titularidade
- **Due diligence**: verificar informações antes da transação

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Parâmetros de consulta: `plate`
