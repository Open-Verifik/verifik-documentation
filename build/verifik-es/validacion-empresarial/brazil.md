# Verificación empresarial (CNPJ)

> Verificar empresas brasileñas usando CNPJ (Cadastro Nacional da Pessoa Jurídica)
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/company`

Verifica una persona jurídica brasileña contra los registros oficiales de CNPJ. Usa documentType=CNPJ y un documentNumber de 14 dígitos sin separadores. Suele devolver situación registral, domicilio, naturaleza jurídica y actividades económicas. Apto para KYB, debida diligencia y cumplimiento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Permitido: CNPJ. |
| `documentNumber` | `string` | Yes | — | CNPJ de 14 dígitos, sin separadores. Example: `09159197000180`. |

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

### Notas

- `documentNumber` debe ser de 14 dígitos sin separadores.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/br/company
```

- Query params: `documentType`, `documentNumber`
