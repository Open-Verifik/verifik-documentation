# Peru — Seguro veicular (SOAT)

> Este serviço fornece informações sobre o status do seguro de um veículo no Peru. Retorna detalhes como nome da seguradora, datas de início e fim da apólice, número da placa, número da apólice, tipo de uso, classe do veículo e status da apólice.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/vehicle-insurance/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/soat`

Este serviço fornece informações sobre o status do seguro de um veículo no Peru. Retorna detalhes como nome da seguradora, datas de início e fim da apólice, número da placa, número da apólice, tipo de uso, classe do veículo e status da apólice.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número da placa a ser consultada, sem espaços ou pontos. Example: `ABC123`. |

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
    "plate": "ABC123",
    "soat": {
      "ConsultarSoatResult": {
        "NombreCompania": "Interseguro",
        "FechaInicio": "27/04/2022",
        "FechaFin": "27/04/2023",
        "Placa": "ABC123",
        "NúmeroPoliza": "000000000000000000001",
        "NombreUsovehiculo": "PARTICULAR",
        "NombreClasevehiculo": "AUTOMOVIL",
        "Estado": "VIGENTE",
        "CodigoUnicoPoliza": "0000000000000000000000008",
        "CodigoSBSAseguradora": "001",
        "FechaControlPolicial": "26/04/2022"
      }
    }
  },
  "signature": {
    "dateTime": "July 19, 2022 3:08 PM",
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

## Casos de uso

- **Verificação do SOAT**: validar o status atual do seguro obrigatório contra acidentes de trânsito.
- **Serviços de seguros**: verificar apólices ativas e datas de expiração.
- **Controle de trânsito**: validar a conformidade com o seguro obrigatório.
- **Empresas de transporte**: verificar o seguro dos veículos da frota.
- **Verificação de conformidade**: confirmar a validade da apólice.

## Recursos

- ✅ Consulta pelo número da placa.
- ✅ Informações completas da apólice SOAT.
- ✅ Nome da seguradora.
- ✅ Datas de início e fim da apólice.
- ✅ Status da apólice (VIGENTE/INATIVA).
- ✅ Código único da apólice.
- ✅ Código SBS da seguradora.
- ✅ Data de controle policial.
- ✅ Resposta certificada pela Verifik.co.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/soat
```

- Parâmetros de consulta: `plate`
