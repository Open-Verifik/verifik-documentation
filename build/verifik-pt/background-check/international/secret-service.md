# Foragidos mais procurados do U.S. Secret Service

> Consulte foragidos procurados pelo U.S. Secret Service por grandes fraudes financeiras, grupos de ransomware, fraude bancária e falsificação de moeda.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/secret-service/

### Endpoint

**GET** `https://api.verifik.co/v2/secret-service`

Consulte foragidos procurados pelo U.S. Secret Service por grandes fraudes financeiras, grupos de ransomware, fraude bancária e falsificação de moeda.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nome completo ou apelido conhecido da pessoa a pesquisar. Obrigatório se os parâmetros do documento não forem informados. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Número do documento. Obrigatório se fullName não for informado. |
| `documentType` | `string` | No | `CC` | Tipo de documento (ex.: PAS, CC, DNI). Padrão: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInSecretService": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

O **United States Secret Service (USSS)**, agência do **Department of Homeland Security**, investiga grandes crimes financeiros, crimes cibernéticos transnacionais, fraudes em sistemas de pagamento, ataques de ransomware, roubo de identidade e falsificação de moeda.

A lista Most Wanted do USSS acompanha suspeitos internacionais e cibercriminosos com acusações federais, mandados de prisão ativos e recompensas multimilionárias em dólares.

---

## Referência da API

### Casos de uso

- **Triagem antifraude e de crimes financeiros:** detecte suspeitos procurados por fraude eletrônica em larga escala, exploração de processadoras de pagamento ou invasões bancárias.
- **Cibersegurança e due diligence de executivos:** consulte profissionais técnicos essenciais e prestadores terceirizados nas listas federais de monitoramento de crimes cibernéticos.
- **Investigações AML / SAR:** cruze transações sinalizadas com os foragidos do Secret Service.

---

## Testes no sandbox

| Consulta da pessoa | Endpoint | Resultado esperado |
| :--- | :--- | :--- |
| Documento ímpar `10000001` | `/v2/secret-service` | Foragido de alta notoriedade (`foundInSecretService: true`). |
| Documento par `10000002` | `/v2/secret-service` | Registro limpo (`foundInSecretService: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/secret-service
```

- Parâmetros de consulta: `fullName`, `documentNumber`, `documentType`
