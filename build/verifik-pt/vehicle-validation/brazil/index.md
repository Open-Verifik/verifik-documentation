# 🇧🇷 Brasil — Informações do veículo

> Consulta por placa no Brasil: atributos tipo cadastro (marca, modelo, anos, chassi/VIN, códigos FIPE quando aplicável) para frotas, seguros, garantias e marketplaces.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/vehicle`

Com uma placa brasileira, a Verifik devolve em uma única requisição dados estruturados do veículo para vincular um ativo físico a atributos verificados e normalizados. É voltada a onboarding de frota e mobilidade, cotação e sinistros de seguro, financiamento garantido e análise de colateral, e checagens em marketplace ou concessionária…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa a consultar (letras e números; a capitalização é normalizada). Exemplo: PZY7H82. |

### Example Query

```json
{
  "plate": "PZY7H82"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "bodyType": "AU - HATCH PEQUENO",
    "brand": "HYUNDAI",
    "chassis": "9BHBG51CAJP791679",
    "color": "BRANCA",
    "country": "Brasil",
    "denatranWarning": "",
    "doors": "0",
    "engine": "998",
    "factory": "NACIONAL",
    "fipeCodes": [],
    "fuelType": "ALCOOL / GASOLINA",
    "irregularitiesCount": 0,
    "irregularityCode": "",
    "manufacturer": "HYUNDAI",
    "model": "HYUNDAI/HB20 1.0M COMFOR",
    "modelYear": "2018",
    "plate": "PZY7H82",
    "transmission": "",
    "vehicle": "AUTOMOVEL",
    "version": "HB20",
    "yearOfManufacture": "2017"
  },
  "signature": {
    "dateTime": "June 30, 2026 3:10 PM",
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

## Consulta de informações do veículo

### Campos de resposta

| Campo | Tipo | Descrição |
| ----- | ---- | --------- |
| `bodyType` | string | Tipo de veículo retornado pelo registro. |
| `brand` | string | Marca do veículo. |
| `chassis` | string | Chassi ou VIN retornado pelo registro. |
| `color` | string | Cor registrada do veículo. |
| `country` | string | País do registro do veículo. |
| `denatranWarning` | string | Status ou aviso do Denatran quando disponível; muitas vezes uma string vazia. |
| `doors` | string | Capacidade de passageiros do registro; pode ser `"0"` quando a fonte não a informa. |
| `engine` | string | Cilindrada ou referência de motor no registro. |
| `factory` | string | Origem ou região de fabricação. |
| `fipeCodes` | string[] | Códigos FIPE relacionados ao veículo quando disponíveis. |
| `fuelType` | string | Tipo de combustível registrado. |
| `irregularitiesCount` | number | Número de restrições ou irregularidades ativas encontradas. |
| `irregularityCode` | string | Restrições ativas unidas em uma string; vazio quando não há restrições. |
| `manufacturer` | string | Fabricante retornado pelo registro. |
| `model` | string | Descrição do modelo registrado. |
| `modelYear` | string | Ano do modelo. |
| `plate` | string | Placa normalizada retornada pela consulta. |
| `transmission` | string | Transmissão quando disponível; registros obtidos pela fonte registral podem retornar uma string vazia. |
| `vehicle` | string | Categoria do veículo no registro. |
| `version` | string | Melhor correspondência de modelo/versão FIPE quando disponível. |
| `yearOfManufacture` | string | Ano de fabricação. |

### Notas

- Apenas **`plate`** é obrigatório na query string.
- Registros obtidos pela fonte registral podem retornar **`transmission`** ou **`denatranWarning`** como string vazia.
- **`doors`** pode ser `"0"` quando a fonte registral não retorna capacidade de passageiros.
- **`fipeCodes`** pode ser um array vazio quando não houver correspondência FIPE.
- Provedores de fallback podem retornar cobertura de campos ligeiramente diferente quando a fonte primária não encontrar dados.
- Algumas contas também habilitam o produto **ficha técnica estendida por placa**; use a URL do seu catálogo AppFeature quando esse recurso estiver ativo.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/br/vehicle
```

- Parâmetros de consulta: `plate`
