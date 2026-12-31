# RUNT — Veículo por placa (simplificado)

> Consulta dados essenciais do veículo no RUNT da Colômbia com placa e documento do titular.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-by-plate-simplified/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified`

Versão simplificada da consulta veicular no RUNT, focada em indicadores legais e físicos essenciais (menos carga que histórico de seguro/revisão). Envie documentType, documentNumber e plate na query.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento do titular: CC, CE, PA ou NIT. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços nem pontos. Example: `123456789`. |
| `plate` | `string` | Yes | — | Placa (em geral 5–9 caracteres conforme validação da API). Example: `ABC123`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "31527228",
    "documentType": "CC",
    "plate": "WHH662",
    "vehicle": {
      "capacidadCarga": "0 KILO",
      "cilindraje": "4500",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO VERDE",
      "diasMatriculado": "6686",
      "esRegrabadoChasis": "NO",
      "esRegrabadoMotor": "NO",
      "esRegrabadoSerie": "SI",
      "esRegrabadoVin": "NO",
      "homologaciones": [],
      "idTipoServicio": "2",
      "linea": "T 45",
      "marca": "MAZDA",
      "modelo": "1999",
      "mostrarSolicitudes": "SI",
      "noChasis": "T45LB00445",
      "noPlaca": "WHH662",
      "numRegraSerie": "T45LB9900385RG",
      "organismoTransito": "STRIA DE TTOyTTE MEDELLIN",
      "pasajerosSentados": "30",
      "pesoBruto": null,
      "prendas": "NO",
      "puertas": "2",
      "repotenciado": "NO",
      "seguridadEstado": "NO",
      "tarjetaServicio": "SI",
      "tieneLTImportacion": true,
      "tipoCarroceria": "CERRADA",
      "tipoCombustible": "DIESEL",
      "tipoServicio": "Público",
      "toneladas": "0.00",
      "validacionDIAN": "Exitoso",
      "vehiculoEnsenanza": "NO",
      "verValidaDIAN": false
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 8:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GVMFW"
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
  "message": "missing documentType. missing documentNumber. missing plate"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PA, NIT]"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

### Notas

- Resposta **enxuta**: não cobre todo o histórico de seguro/vistoria como a consulta completa.
- **ACTIVO** indica exemplo de registro válido/em uso.
- **VIN** e chassi ajudam a identificar o veículo.
- Adequado para verificação rápida e controle de acesso.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `plate`
