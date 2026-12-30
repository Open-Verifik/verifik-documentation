# Validação de carteira de motorista no RUNT

> Verifique status, categorias e validade da carteira de motorista colombiana via RUNT.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/drivers-license-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/conductor`

Verifique status, categorias e validade da carteira de motorista colombiana via RUNT.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores permitidos: CC, CE, PPT, PA, NIT. Values: `CC`, `CE`, `PPT`, `PA`, `NIT`. |
| `documentNumber` | `string` | Yes | — | Número do documento do motorista, sem espaços ou pontos. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ANSVpayments": [],
    "aptitudeCertificates": [
      {
        "categoria": "B1",
        "descripcionTramite": "Trámite expedición licencia conducción",
        "estadoDocumento": "UTILIZADO",
        "fechaExpedicion": "16/09/2024",
        "fechaSolicitud": "16/09/2024",
        "fechaVencimiento": "16/09/4759",
        "idPersona": "22526545",
        "nombreCea": "CENTRO DE ENSEÑANZA AUTOMOVILISTICA EDWCAR AUTOPISTA NORTE ",
        "tipoCertificado": "CERTIFICADO CONDUCTOR"
      }
    ],
    "citizenStatus": "ACTIVA",
    "consultationDateTime": "2025-10-10T19:29:01.599Z",
    "documentNumber": "63535709",
    "documentType": "CC",
    "driverStatus": "ACTIVO",
    "fullName": "ARLETH PATRICIA RUEDA CORREA",
    "identityValidationAttempts": {
      "estadoUsuario": "ACTIVO",
      "fechaDesbloqueo": null,
      "validaciones": []
    },
    "identityValidationRequests": {
      "estadoUsuario": "ACTIVO",
      "fechaDesbloqueo": null,
      "validaciones": []
    },
    "infractions": {
      "nroPazYSalvo": "840377030067",
      "tieneMultas": "NO"
    },
    "inscriptionDate": "27/01/2023",
    "inscriptionNumber": "22526545",
    "licenses": [
      {
        "authorityTransit": null,
        "category": "B1",
        "dueDate": "19/09/2034",
        "endDateSuspension": null,
        "examExpirationDate": null,
        "expeditionDate": "19/09/2024",
        "licenceNumber": "63535709",
        "otExpide": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "resolutionNumber": null,
        "restrictions": null,
        "startDateSuspension": null,
        "status": "ACTIVA",
        "substratum": "63535709"
      }
    ],
    "medicalCertificates": [],
    "requests": [
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "estadoSolicitud": "AUTORIZADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "19/09/2024",
        "identificador": "C 63535709",
        "nombreTramite": "Trámite expedición licencia conducción",
        "numeroSolicitud": "249765412",
        "registro": "RNC",
        "tramitesRealizados": "29"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "CENTRO DE ENSEÑANZA AUTOMOVILISTICA EDWCAR AUTOPISTA NORTE ",
        "estadoSolicitud": "AUTORIZADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "16/09/2024",
        "identificador": "C 63535709",
        "nombreTramite": "TRÁMITE CERTIFICADO APTITUD EN CONDUCCIÓN",
        "numeroSolicitud": "249498842",
        "registro": "RNC",
        "tramitesRealizados": "35"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "estadoSolicitud": "AUTORIZADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "02/09/2024",
        "identificador": "FNQ366",
        "nombreTramite": "TRÁMITE LEVANTAMIENTO ALERTA",
        "numeroSolicitud": "248089667",
        "registro": "RNA",
        "tramitesRealizados": "26"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "CENTRO DE RECONOCIMIENTO DE CONDUCTORES CERTIPASE SAS",
        "estadoSolicitud": "APROBADA",
        "estadoTramite": "APROBADO",
        "fechaSolicitud": "08/08/2024",
        "identificador": "C 63535709",
        "nombreTramite": "Tramite certificado aptitud fisica mental motriz",
        "numeroSolicitud": "245823594",
        "registro": "RNC",
        "tramitesRealizados": "38"
      },
      {
        "descripcionTipoValidacion": null,
        "descripcionValidacion": null,
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA ",
        "estadoSolicitud": "REGISTRADA",
        "estadoTramite": "SOLICITADO",
        "fechaSolicitud": "29/03/2023",
        "identificador": "FNQ366",
        "nombreTramite": "TRÁMITE INSCRIPCIÓN ALERTA",
        "numeroSolicitud": "207145814",
        "registro": "RNA",
        "tramitesRealizados": "11"
      }
    ],
    "sicovRequests": [],
    "totalLicenses": "1",
    "transitTaxes": {},
    "firstName": "ARLETH PATRICIA",
    "lastName": "RUEDA CORREA",
    "arrayName": [
      "ARLETH",
      "PATRICIA",
      "RUEDA",
      "CORREA"
    ]
  },
  "signature": {
    "dateTime": "October 10, 2025 7:29 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "3R2V0"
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
  "message": "missing documentType. missing documentNumber"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC, CE, PPT, PA, NIT]"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

A API de validação de carteira de motorista da Verifik permite consultar informações oficiais registradas no Registro Único Nacional de Tránsito (RUNT) da Colômbia usando o número do documento do motorista.

Esta integração é essencial para transportadoras, locadoras de veículos, seguradoras e plataformas de logística que precisam verificar a situação legal e a habilitação dos motoristas antes de contratar ou autorizar o uso de veículos.

## O que a API retorna?

Ao consultar por número de documento, a API retorna dados atualizados diretamente do RUNT, incluindo:

-   Nome completo do motorista e dados do documento
-   Status da carteira (ativa, suspensa, cancelada)
-   Categorias da carteira (por exemplo, B1, C1, A2)
-   Datas de vencimento de cada categoria
-   Status do certificado médico e de aptidão
-   Histórico de multas e infrações de trânsito (SIMIT/RUNT)

Esses dados permitem verificar a capacidade e a situação legal do motorista para conduzir veículos.

## Casos de uso

A API de consulta de carteiras de motorista do RUNT é usada em vários setores:

-   **Transporte e logística**: para verificar a aptidão do motorista e a validade da carteira na contratação.
-   **Locadoras de veículos**: para garantir que os clientes tenham carteira válida antes de entregar o veículo.
-   **Seguradoras**: para avaliação de risco e emissão de apólices com base no histórico do motorista.
-   **Entregas sob demanda e transporte por aplicativo**: para validar em tempo real as credenciais dos trabalhadores autônomos.

## Conformidade e qualidade dos dados

### Conformidade, disponibilidade e precisão

A API se conecta diretamente a fontes oficiais como o RUNT, garantindo:

-   Informações verificadas e atualizadas.
-   Alta disponibilidade e tempos de resposta ideais.
-   Conformidade com as regulamentações de KYC e de transporte.
-   Proteção de dados conforme a Lei 1581 de 2012.

### Informações técnicas adicionais

-   **Método**: GET
-   **Formato da resposta**: JSON
-   **Frequência de atualização**: tempo real, conforme a fonte RUNT
-   **Fonte oficial**: Registro Único Nacional de Tránsito (RUNT), Colômbia
-   **Cobertura**: nacional
-   As categorias da carteira incluem B1 (carros), A2 (motocicletas), C1 (caminhões) etc.
-   O status "ACTIVA" indica que a carteira está válida no momento.
-   Um motorista pode ter várias categorias de carteira.

## Sobre a Verifik

A Verifik é uma plataforma de verificação de identidade e conformidade que conecta empresas a fontes oficiais de dados em toda a América Latina.
Suas soluções de API automatizam KYC, KYB, AML e verificação de antecedentes, reduzindo o risco de fraude e fortalecendo a confiança digital.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/conductor
```

- Parâmetros de consulta: `documentType`, `documentNumber`
