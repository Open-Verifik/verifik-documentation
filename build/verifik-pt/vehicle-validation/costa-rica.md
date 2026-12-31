# 🇨🇷 Costa Rica — Informações de veículo

> Consulta de veículo costarriquense por placa via GET /v2/cr/vehicle com placa obrigatória; retorna proprietário, especificações, infrações e histórico de proprietários quando disponível.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/vehicle`

Envie uma requisição GET com o parâmetro de query plate (sem espaços ou pontuação). Uma resposta bem-sucedida inclui dados estruturados do veículo, campos do proprietário e arrays de histórico quando disponíveis.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a ser consultada, sem espaços ou pontos. Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "currentOwner": "MARIA ELENA LOPEZ GARCIA",
    "dataVehicle": {
      "engineDisplacement": "1600",
      "estateValue": "$15000000",
      "grossWeight": "1850 kg",
      "netWeight": "1420 kg",
      "noVin": "JTD00000001",
      "occupants": "5",
      "power": "120 HP",
      "traction": "4x2"
    },
    "infractions": [],
    "ownerHistory": [
      {
        "date": "15/01/2020",
        "fullName": "MARIA ELENA LOPEZ GARCIA"
      },
      {
        "date": "10/06/2015",
        "fullName": "JOSE ANTONIO PEREZ RODRIGUEZ"
      }
    ],
    "plate": "AA123BA",
    "vehicle": "TOYOTA COROLLA XLI"
  },
  "signature": {
    "dateTime": "July 27, 2026 3:00 PM",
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
  "message": "missing plate\n"
}
```

Este serviço retorna informações detalhadas sobre um veículo registrado na Costa Rica usando sua **placa**. Os dados típicos incluem o proprietário atual, especificações do veículo (cilindrada, valor fiscal, pesos, capacidade, potência, tração), histórico de **infrações** e **proprietários anteriores** quando disponibilizados pela fonte.

Use-o para verificações de frota, seguros e fluxos de conformidade.

## Recursos

- **Recuperação de informações do veículo**: obtém dados completos do veículo a partir do registro veicular costarriquense.
- **Validação de placa**: verifica placas de veículos registrados na Costa Rica.
- **Informações do proprietário atual**: recupera detalhes do proprietário atual do veículo.
- **Especificações do veículo**: obtém cilindrada, valor fiscal, peso, capacidade, potência e tração.
- **Histórico de infrações**: acessa o histórico completo de infrações de trânsito.
- **Histórico de proprietários**: visualiza a lista cronológica de todos os proprietários anteriores do veículo.
- **Autoridade judicial**: obtém informações sobre as autoridades judiciais que tratam das infrações.
- **Informações da autuação**: acessa números de autuação e de sumários para infrações.
- **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
- **Dados em tempo real**: acesso a informações atualizadas do veículo.
- **Tratamento de erros abrangente**: respostas de erro detalhadas para diversos cenários.
- **Integração com o registro costarriquense**: acesso direto ao banco oficial de veículos da Costa Rica.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cr/vehicle
```

- Parâmetros de consulta: `plate`
