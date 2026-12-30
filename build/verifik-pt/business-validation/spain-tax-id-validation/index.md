# Espanha — Validação de identificação fiscal (NIF / NIE / CIF)

> Valide códigos de identificação fiscal espanhóis (NIF, NIE, CIF) com validação criptográfica de dígito verificador, detalhamento do tipo de entidade e situação de registro no VIES.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/spain-tax-id-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/es/tax-id/validate`

Valide um identificador fiscal espanhol com as fórmulas criptográficas oficiais de controle e a base de dados oficial da autoridade tributária.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Identificador fiscal espanhol a validar (ex.: A28015865, 12345678Z, Y1234567X). |
| `documentType` | `string` | No | — | Classificação explícita do documento (NIF, NIE ou CIF). Se omitida, o serviço infere o tipo automaticamente pela sintaxe. |

### Example Query

```json
{
  "documentNumber": "A28015865",
  "documentType": "CIF"
}
```

### Sample Responses

#### 200 (Valid Corporate CIF)

```json
{
  "data": {
    "valid": true,
    "documentNumber": "A28015865",
    "documentType": "CIF",
    "category": "CORPORATION_CIF",
    "entityTypeDescription": "Sociedad Anónima",
    "province": "Madrid",
    "viesRegistered": true,
    "businessName": "TELEFONICA SA"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid Checksum)

```json
{
  "data": {
    "valid": false,
    "documentNumber": "A28015869",
    "documentType": "CIF",
    "category": "INVALID_CHECKSUM",
    "entityTypeDescription": null,
    "province": null,
    "viesRegistered": false,
    "businessName": null
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official tax authority service is temporarily unavailable. Please retry shortly."
}
```

A **API de validação de identificação fiscal da Espanha** autentica códigos de identificação fiscal espanhóis, verificando cidadãos (*NIF*), residentes estrangeiros (*NIE*) e pessoas jurídicas (*CIF*).

O serviço avalia os algoritmos oficiais de dígito verificador (letras de controle de módulo 23 para NIF/NIE de pessoas e somas de verificação de módulo 11 para CIF de empresas), classifica a estrutura jurídica e a província de constituição e cruza o registro com a base europeia VIES.

---

## Referência da API

### Notas

- **Tipos de entidade nos CIFs:** a letra inicial indica a forma jurídica (`A`: Sociedad Anónima, `B`: Sociedad de Responsabilidad Limitada, `C`: Sociedad Colectiva, `G`: Asociaciones etc.).
- **Determinação da província:** os dois primeiros dígitos do bloco numérico identificam a delegação provincial de constituição (ex.: `28` para Madri, `08` para Barcelona).
- **Registro no VIES:** o indicador `viesRegistered` mostra se a entidade tem cadastro ativo de operador intracomunitário de IVA junto à autoridade tributária oficial.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **CIF empresarial válido (Sociedad Anónima)** | `documentNumber: "A28015865"` | `200 OK` — `valid: true`, `documentType: "CIF"`, `entityTypeDescription: "Sociedad Anónima"`, `province: "Madrid"`, `businessName: "TELEFONICA SA"` |
| **DNI / NIF válido de pessoa física** | `documentNumber: "12345678Z"` | `200 OK` — `valid: true`, `documentType: "NIF"`, `category: "INDIVIDUAL_DNI"` |
| **Dígito verificador inválido** | `documentNumber: "A28015860"` | `200 OK` — `valid: false`, `expectedCheckCharacter: "5"` |
| **Não encontrado** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **Parâmetros ausentes** | Omita `documentNumber` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/es/tax-id/validate
```

- Parâmetros de consulta: `documentNumber`, `documentType`
