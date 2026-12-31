# Validação de SOAT e RTM no RUNT

> Verifique a situação do seguro obrigatório (SOAT) e da inspeção técnica (RTM) de veículos na Colômbia. API em tempo real para conformidade de trânsito.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-soat-rtm/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehiculo`

Verifique a situação do seguro obrigatório (SOAT) e da inspeção técnica (RTM) de veículos na Colômbia. API em tempo real para conformidade de trânsito.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores permitidos: CC, CE, PA, RC, NIT. |
| `documentNumber` | `string` | Yes | — | Número do documento do proprietário do veículo, sem espaços nem pontos. Example: `123456789`. |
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
    "documentType": "CC",
    "documentNumber": "123456789",
    "plate": "XXXXX",
    "vehicleInformation": {
      "color": "PLATEADO",
      "brand": "CHERY",
      "line": "QQ3 SQR7080 S116",
      "status": "ACTIVO",
      "enrollmentDate": "07/10/2010",
      "plate": "XXXXX"
    },
    "soat": {
      "valid": true,
      "expeditionDate": "10/09/2021",
      "dueDate": "11/09/2022",
      "coverageStartDate": "12/09/2021",
      "soatNumber": "XXXXXX"
    },
    "techReview": {
      "valid": true,
      "reviewNumber": "XXXXX",
      "expeditionDate": "12/09/2021",
      "dueDate": "12/09/2022",
      "requireTechReview": true
    },
    "consultationDateTime": "2022-03-03T17:10:00.568Z"
  },
  "signature": {
    "dateTime": "March 3, 2022 12:10 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing plate\n"
}
```

#### 409 - Invalid Document Type

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC]"
}
```

A API de validação de SOAT e RTM da Verifik oferece acesso em tempo real à situação dos documentos obrigatórios de veículos registrados na Colômbia: o seguro obrigatório de acidentes de trânsito (SOAT) e a revisão técnico-mecânica (RTM).

Este serviço é essencial para garantir que os veículos cumpram as normas de trânsito da Colômbia, ajudando a evitar multas e problemas legais.

## Quais informações a API retorna?

Quando uma consulta é feita com a placa e o documento do proprietário, a API retorna:

-   **Status do SOAT**: validade, número da apólice, seguradora, datas de emissão e vencimento.
-   **Status da RTM**: validade, número do certificado, centro de diagnóstico, datas de emissão e vencimento.
-   **Detalhes do veículo**: marca, linha, modelo, cor e status do registro.
-   **Verificação do proprietário**: confirmação do número do documento associado ao veículo.

## Casos de uso empresariais

A API de consulta de SOAT e RTM no RUNT é amplamente usada para:

-   **Seguradoras**: para verificar a cobertura vigente antes de emitir novas apólices ou processar sinistros.
-   **Gestão de frotas**: para monitorar automaticamente os vencimentos e programar renovações.
-   **Aplicativos de transporte**: para garantir que os veículos dos motoristas estejam legalmente aptos a operar.
-   **Autoridades de trânsito**: para automatizar verificações de conformidade e fiscalização.

## Conformidade e qualidade dos dados

### Conformidade, disponibilidade e precisão

A API se conecta diretamente a fontes oficiais como o RUNT, garantindo:

-   Informações verificadas e atualizadas.
-   Alta disponibilidade e tempos de resposta ideais.
-   Conformidade regulatória com as leis de trânsito.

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
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `plate`
