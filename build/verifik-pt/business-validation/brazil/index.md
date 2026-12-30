# Verificação empresarial no Brasil

> Valide empresas brasileiras com CNPJ pela API KYB da Verifik e fontes oficiais.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/company`

Verifica uma pessoa jurídica brasileira nos registros oficiais de CNPJ. Envie documentType=CNPJ e um documentNumber com 14 dígitos sem separadores. Os campos típicos incluem situação cadastral, endereço, natureza jurídica e atividades econômicas principal e secundária. Use para KYB, due diligence de fornecedores e compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: CNPJ. |
| `documentNumber` | `string` | Yes | — | CNPJ de 14 dígitos sem separadores. Example: `09159197000180`. |

### Example Query

```json
{
  "documentType": "CNPJ",
  "documentNumber": "09159197000180"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": {
      "city": "CAMPINAS",
      "complement": "KM 98",
      "district": "JARDIM EULINA",
      "state": "SP",
      "street": "ROD ANHANGUERA KM 98",
      "zipCode": "SN"
    },
    "businessName": "ROBERT BOSCH LIMITADA",
    "documentNumber": "45990181000189",
    "documentType": "CNPJ",
    "legalNature": "206-2 - Sociedade Empresária Limitada",
    "mainActivity": [
      {
        "code": "29.41-7-00",
        "description": "Fabricação de peças e acessórios para o sistema motor de veículos automotores"
      }
    ],
    "openingDate": "21/07/1966",
    "secondaryActivities": [
      {
        "code": "18.30-0-03",
        "description": "Reprodução de software em qualquer suporte"
      },
      {
        "code": "23.99-1-02",
        "description": "Fabricação de abrasivos"
      },
      {
        "code": "25.39-0-02",
        "description": "Serviços de tratamento e revestimento em metais"
      },
      {
        "code": "26.10-8-00",
        "description": "Fabricação de componentes eletrônicos"
      },
      {
        "code": "26.40-0-00",
        "description": "Fabricação de aparelhos de recepção, reprodução, gravação e amplificação de áudio e vídeo"
      },
      {
        "code": "82.99-7-99",
        "description": "Outras atividades de serviços prestados principalmente às empresas não especificadas anteriormente"
      },
      {
        "code": "85.99-6-04",
        "description": "Treinamento em desenvolvimento profissional e gerencial"
      }
    ],
    "status": "ATIVA",
    "taxId": "45.990.181/0001-89",
    "tradeName": "",
    "type": "MATRIZ"
  },
  "signature": {
    "dateTime": "October 10, 2025 11:02 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "2EM87"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

A API de verificação empresarial da Verifik autentica empresas brasileiras com base em dados governamentais oficiais. Foi projetada para agilizar KYB, prevenir fraudes e apoiar conformidade regulatória.

## O que esta API valida?

Ela consulta registros oficiais para validar:

- **Razão social e número CNPJ**: compatível com *Cadastro Nacional da Pessoa Jurídica* (CNPJ).
- **Informações da empresa**: nome empresarial, natureza jurídica, data de abertura, status e endereço.
- **Atividades econômicas**: códigos e descrições das atividades principal e secundárias.
- **Correspondência**: as informações conferem com o número CNPJ?

## Referência da API

### Notas

- `documentNumber` deve ter 14 dígitos sem separadores.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/br/company
```

- Parâmetros de consulta: `documentType`, `documentNumber`
