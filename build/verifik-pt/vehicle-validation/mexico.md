# México

> Verifique informações de veículos mexicanos usando a placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/mexico/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/vehiculo/placa`

O serviço de informações de veículo fornece dados detalhados sobre um veículo no México com base no número de sua placa. Este serviço retorna especificamente informações sobre marca, modelo, ano, VIN e outros detalhes relacionados. Envie a placa no parâmetro de query plate em uma requisição GET; as respostas incluem campos voltados ao…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Placa do veículo a ser consultada. Example: `ABC1234`. |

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
  "success": true,
  "data": {
    "plate": "ABC1234",
    "make": "Nissan",
    "model": "Sentra",
    "year": "2021",
    "engine": "2.0L",
    "transmission": "CVT",
    "fuelType": "Gasoline",
    "vin": "1N4AL3AP8JC123456",
    "registrationDate": "10/08/2021",
    "status": "active",
    "owner": "Carlos Rodríguez",
    "state": "Jalisco",
    "city": "Guadalajara"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Vehicle not found",
  "code": "VEHICLE_NOT_FOUND"
}
```

## Casos de uso

- **Verificação de seguros**: verificar dados do veículo para fins de seguro.
- **Concessionárias**: validar informações do veículo antes da compra.
- **Gestão de frotas**: rastrear informações de veículos da empresa.
- **Aplicação da lei**: verificar registro e propriedade do veículo.
- **Diligência prévia**: verificar informações do veículo para transações.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/mx/vehiculo/placa
```

- Parâmetros de consulta: `plate`
