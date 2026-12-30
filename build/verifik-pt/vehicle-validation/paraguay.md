# 🇵🇾 Paraguai — Informações do veículo

> Serviço paraguaio de validação veicular para obter informações abrangentes do veículo pela placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/paraguay/

### Endpoint

**GET** `https://api.verifik.co/v2/py/vehicle`

Consulte um veículo no Paraguai pela plate (matrícula). Devolve detalhes do veículo e do proprietário para verificação e conformidade.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número da placa a ser consultada. Example: `ABC123`. |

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
    "axles": "3",
    "brand": "MERCEDES BENZ",
    "chassis": "9BM958207GB012345",
    "owner": "CI086-COOPERATIVA CHORTITZER LTDA.",
    "plate": "ABC123",
    "service": "CARGA NACIONAL",
    "situation": "VENCIDA",
    "type": "CAMION CISTERNA",
    "year": "2023"
  },
  "signature": {
    "dateTime": "June 24, 2024 7:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "Z4ALR"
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

Este serviço fornece informações detalhadas sobre um veículo no Paraguai usando o número de sua placa. A resposta inclui detalhes do veículo como marca, chassi, tipo, ano, número de eixos, nome do proprietário, tipo de serviço, status atual do veículo e número da placa.

Essa informação é útil para diversos fins, incluindo verificação de veículos, checagem de propriedade e monitoramento de conformidade.

## Recursos

- **Recuperação de informações do veículo**: obtém detalhes completos do veículo a partir do registro veicular paraguaio.
- **Validação de placa**: verifica placas de veículos registrados no Paraguai.
- **Especificações do veículo**: acessa especificações detalhadas, incluindo:
  - Marca e informações do fabricante.
  - Número do chassi para identificação do veículo.
  - Tipo e classificação do veículo.
  - Ano de fabricação e detalhes do modelo.
  - Número de eixos para configuração do veículo.
- **Informações de propriedade**: recupera detalhes do proprietário atual do veículo.
- **Classificação do tipo de serviço**: obtém informações sobre o tipo de serviço do veículo (ex.: CARGA NACIONAL).
- **Monitoramento do status do veículo**: acessa a situação e o status atuais do veículo.
- **Verificação de conformidade**: verifica conformidade e status de registro do veículo.
- **Múltiplas linguagens de programação**: suporte para JavaScript, Python, PHP e Swift.
- **Dados em tempo real**: acesso a informações atualizadas do veículo.
- **Tratamento de erros abrangente**: respostas de erro detalhadas para diversos cenários.
- **Integração com o registro paraguaio**: acesso direto ao banco oficial de veículos do Paraguai.
- **Classificação por tipo de veículo**: suporte a vários tipos de veículos, incluindo caminhões, tanques e veículos comerciais.
- **Verificação de propriedade**: verifica a propriedade do veículo para fins legais e comerciais.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/py/vehicle
```

- Parâmetros de consulta: `plate`
