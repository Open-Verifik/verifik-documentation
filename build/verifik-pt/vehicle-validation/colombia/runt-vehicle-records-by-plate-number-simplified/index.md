# Validação simplificada de veículo por placa no RUNT

> Consulta RUNT simplificada com dados essenciais do veículo por placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-records-by-plate-number-simplified/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified`

Consulta RUNT simplificada com dados essenciais do veículo por placa.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores permitidos: CC, CE, PA, NIT. Values: `CC`, `CE`, `PA`, `NIT`. |
| `documentNumber` | `string` | Yes | — | Número do documento do proprietário do veículo, sem espaços ou pontos. Example: `123456789`. |
| `plate` | `string` | Yes | — | Placa do veículo a consultar. Example: `ABC123`. |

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

Verifik's Simplified Vehicle Validation API allows you to retrieve essential vehicle information from the Registro Único Nacional de Tránsito (RUNT) using the license plate and owner's document number.

Esta versão leve da consulta de veículos foi projetada para aplicações que precisam verificar rapidamente a identidade e as características básicas do veículo, sem o grande volume de dados do histórico de seguro e inspeção técnica.

## O que a API retorna?

Quando uma consulta é feita, a API retorna os principais dados do veículo, incluindo:

-   Número da placa do veículo
-   Marca, modelo e linha
-   Cor e tipo de serviço (por exemplo, público, particular)
-   Classe (por exemplo, automóvel, caminhão)
-   Números de motor, chassi e VIN
-   Status do registro (ativo)

Esses dados são suficientes para verificação básica de identidade e gestão de inventário.

## Referência da API

### Notas

-   Esta versão simplificada fornece informações essenciais do veículo, sem os dados detalhados de seguro e inspeção técnica.
-   O status "ACTIVO" significa que o veículo está registrado e em operação no momento.
-   Os números VIN (número de identificação do veículo) e de chassi são fornecidos para identificar o veículo.
-   Este serviço é ideal para necessidades básicas de verificação de veículos.

---

## Casos de uso

A API simplificada de consulta de veículos no RUNT é ideal para:

-   **Gestão de estacionamentos**: para verificar os dados dos veículos nos pontos de entrada/saída.
-   **Logística e gestão de frotas**: cadastro rápido de veículos em sistemas internos.
-   **Lojas de autopeças**: para confirmar as especificações do veículo e a compatibilidade das peças.
-   **Pedágios e controle de acesso**: validação rápida da categoria do veículo.

## Conformidade e qualidade dos dados

### Conformidade, disponibilidade e precisão

A API se conecta diretamente a fontes oficiais como o RUNT, garantindo:

-   Informações verificadas e atualizadas.
-   Alta disponibilidade e tempos de resposta ideais.
-   Conformidade regulatória com as leis de proteção de dados.

### Informações técnicas adicionais

-   **Método**: GET
-   **Formato da resposta**: JSON
-   **Frequência de atualização**: tempo real
-   **Fonte oficial**: RUNT Colômbia
-   **Cobertura**: nacional

## Sobre a Verifik

A Verifik é uma plataforma de verificação de identidade e conformidade que conecta empresas a fontes oficiais de dados em toda a América Latina.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-simplified
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `plate`
