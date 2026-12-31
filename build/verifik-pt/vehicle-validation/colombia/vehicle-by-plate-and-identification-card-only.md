# RUNT- Validação de veículos por placa e número de documento

> Validação RUNT por placa e documento do proprietário.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/vehicle-by-plate-and-identification-card-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate`

Validação RUNT por placa e documento do proprietário.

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
    "informacionGeneral": {
      "noLicenciaTransito": "10021312347",
      "estadoDelVehiculo": "ACTIVO",
      "tipoServicio": "Particular",
      "claseVehiculo": "CAMIONETA",
      "marca": "MAZDA",
      "linea": "CX-30",
      "modelo": "2021",
      "color": "MACHINE GRAY",
      "noMotor": "PY402912330",
      "noChasis": "3MVDM2WLAML234946",
      "noVin": "3MVDM2WLAML234946",
      "cilidraje": "2488",
      "tipoCarroceria": "WAGON",
      "fechaMatricula": "17/10/2020",
      "tieneGravamenes": "NO",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "clasificacion": "AUTOMOVIL",
      "tipoCombustible": "GASOLINA",
      "noPlaca": "ABC123",
      "puertas": "5"
    },
    "datosTecnicos": {
      "pesoBrutoVehicular": "1939",
      "noEjes": "2",
      "pasajerosSentados": "5"
    },
    "soat": [
      {
        "noPoliza": "355100023467200",
        "fechaExpedicion": "03/10/2023",
        "fechaVigencia": "17/10/2023",
        "fechaVencimiento": "16/10/2024",
        "entidadExpideSoat": "SEGUROS COMERCIALES BOLIVAR S.A",
        "estado": "VIGENTE",
        "tipoTarifa": "221"
      }
    ],
    "polizasResponsabilidadCivil": [],
    "tecnoMecanica": [
      {
        "vigente": "NO APLICA"
      }
    ],
    "solicitudes": [
      {
        "noSolicitud": "124539870",
        "fechaSolicitud": "17/10/2020",
        "estado": "AUTORIZADA",
        "tramitesRealizados": "Tramite matricula inicial",
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 14, 2024 2:23 PM"
  },
  "id": "DWTV2"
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

A API de validação de veículos da Verifik permite consultar informações oficiais registradas no Registro Único Nacional de Tránsito (RUNT) da Colômbia, usando o número da placa do veículo como identificador principal.

Esta integração é ideal para empresas dos setores automotivo, financeiro, de seguros e de mobilidade que precisam confirmar a autenticidade dos dados do veículo antes de aprovar transações, emitir apólices de seguro ou realizar procedimentos de controle e conformidade.

## O que a API retorna?

Quando uma consulta por placa é feita, a API retorna dados atualizados diretamente do RUNT, incluindo:

-   Número da placa do veículo
-   Marca, linha e modelo
-   Classe e tipo de serviço
-   Status atual (ativo, cancelado, pendente)
-   Data de registro
-   Entidade de registro
-   Informações de propriedade e registro
-   Seguradora e tipo de apólices (Responsabilidade Civil Contratual ou Extracontratual, não compreensiva / todo risco).

Esses dados permitem verificar a existência, a legalidade e a situação operacional do veículo consultado.

## Referência da API

### Notas

-   O RUNT fornece informações completas do veículo, incluindo especificações técnicas e situação legal.
-   O SOAT (Seguro Obligatorio de Accidentes de Tránsito) é o seguro obrigatório de acidentes na Colômbia.
-   O status "VIGENTE" indica apólices de seguro ativas/em vigor.
-   O status "ACTIVO" significa que o veículo está registrado e em operação no momento.

---

## Casos de uso

A API de consulta de veículos no RUNT por placa é usada em vários setores:

-   **Seguradoras e instituições financeiras**: para verificar os veículos antes de conceder empréstimos ou emitir apólices.
-   **Empresas de mobilidade e transporte**: para validar a situação legal e técnica dos veículos associados.
-   **Marketplaces de carros usados**: para confirmar os dados de registro e prevenir fraudes.
-   **Órgãos governamentais ou reguladores**: para realizar cruzamentos automatizados em auditorias ou processos de fiscalização.

## Conformidade e qualidade dos dados

### Conformidade, disponibilidade e precisão

A API se conecta diretamente a fontes oficiais como o RUNT, garantindo:

-   Informações verificadas e atualizadas.
-   Alta disponibilidade e tempos de resposta ideais.
-   Conformidade regulatória com os padrões de KYC, KYB e AML.
-   Proteção de dados de acordo com a Ley 1581 de 2012 e os regulamentos da Superintendencia de Transporte.

A Verifik monitora continuamente a disponibilidade das fontes e atualiza seu serviço para garantir a continuidade operacional e a confiabilidade dos dados.

### Informações técnicas adicionais

-   **Método**: GET
-   **Formato da resposta**: JSON
-   **Frequência de atualização**: tempo real, conforme a fonte RUNT
-   **Fonte oficial**: Registro Único Nacional de Tránsito (RUNT), Colômbia
-   **Cobertura**: nacional

## Sobre a Verifik

A Verifik é uma plataforma de verificação de identidade e conformidade que conecta empresas a fontes oficiais de dados em toda a América Latina.
Suas soluções de API automatizam processos de KYC, KYB, AML e validação de veículos, reduzindo o risco de fraude e fortalecendo a confiança digital.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `plate`
