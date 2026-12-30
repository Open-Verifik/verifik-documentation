# 🇨🇱 Chile — Informações de veículo

> Verifique um veículo chileno por placa — dados técnicos, sinalização de multas, RUT do proprietário quando disponível — ideal para frota, seguros e verificações patrimoniais.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/chile/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle`

Consulta por placa (plate, sem espaços ou pontos). Os campos típicos incluem marca, modelo, ano, chassi/VIN, motor, cor, tipo de veículo, resumo de multas e RUT do proprietário quando o registro os disponibiliza — use para onboarding de frota, verificações de garantia e fluxos de sinistros.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Formato atual BB-CC-12 (envie BBCC12, quatro letras + dois dígitos, sem espaços ou pontos). |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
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

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

O serviço chileno de validação de veículos fornece recursos abrangentes de verificação de informações veiculares. Este serviço permite obter informações detalhadas sobre veículos registrados no Chile.

Endpoints veiculares relacionados no Chile:

- **Informações de veículo (`v2/cl/vehicle`)**: dados gerais do registro veicular.
- **Revisão técnica veicular (`v3/cl/vehicle`)**: estado e histórico de inspeções. Veja [Chile - Revisão técnica veicular](/verifik-pt/vehicle-validation/chile/vehicle-technical-review).
- **SOAP veicular (`v2/cl/vehicle-soap`)**: certificado de seguro obrigatório. Veja [Chile - SOAP veicular](/verifik-pt/vehicle-validation/chile/vehicle-soap).

## Consulta de informações de veículo

## Recursos

### Consulta de informações de veículo

- **Registro veicular**: verifica o registro do veículo no Chile.
- **Especificações técnicas**: obtém número do chassi, número do motor, fabricante e modelo.
- **Detalhes do veículo**: acessa informações de ano, cor e tipo.
- **Informações do proprietário**: recupera RUT e detalhes do proprietário do veículo.
- **Status de multas**: verifica multas pendentes associadas ao veículo.
- **Status de roubo**: verifica se o veículo possui ordens de furto/roubo.
- **Transporte público**: verifica a classificação de transporte público.

### Recursos gerais

- **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
- **Dados em tempo real**: acesso a informações atualizadas.
- **Tratamento de erros abrangente**: respostas de erro detalhadas para diversos cenários.
- **Respostas estruturadas**: respostas JSON bem formatadas com verificação de assinatura.
- **Integração com o registro chileno**: acesso direto ao banco oficial de veículos do Chile.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle
```

- Parâmetros de consulta: `plate`
