# 🇧🇴 Bolívia — Informações do veículo

> Serviço de validação de veículos bolivianos para recuperar informações de um veículo pela placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle`

Consulte um veículo pela placa (plate). Retorna detalhes de registro e do veículo para verificação e conformidade.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa do veículo a consultar. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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

O serviço de informações de veículos na Bolívia permite recuperar detalhes precisos sobre um veículo registrado no país. Ao informar a placa, o serviço retorna informações como número da apólice, marca, classe (ex.: motocicleta de trabalho), local de registro, tipo de serviço (ex.: particular) e modelo.

## Recursos

- **Recuperação de informações do veículo**: obtenha detalhes completos do registro boliviano
- **Validação de placa**: verifique placas registradas na Bolívia
- **Informações de seguro**: recupere números de apólice
- **Classificação do veículo**: classe detalhada (ex.: motocicleta de trabalho)
- **Local de registro**: acesse o local de matrícula
- **Tipo de serviço**: particular, comercial ou outro
- **Marca e modelo**: fabricante e modelo do veículo
- **Múltiplas linguagens**: JavaScript, Python, PHP e Swift
- **Dados em tempo real**: informações atuais e atualizadas
- **Tratamento de erros completo**: respostas de erro detalhadas

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle
```

- Parâmetros de consulta: `plate`
