# Chile — Validação de documento de identidade

> Valide um RUN ou RUT chileno em conjunto com o número de série do documento contra fluxos de validação civil ou tributária; retorna um status de vigência para verificação de documentos físicos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/chile-validate-documents/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/validate/documents`

Envie RUN ou RUT, número do documento e número de série impresso para obter um status de vigência a partir de fontes de validação civil ou tributária — use quando o documento físico precisar ser confirmado, não apenas o número.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | RUN (fluxo civil) ou RUT (fluxo tributário). |
| `documentNumber` | `string` | Yes | — | Identificador sem espaços, conforme as diretrizes de integração. Example: `18562530-3`. |
| `serialNumber` | `string` | Yes | — | Número de série impresso no documento; obrigatório para as fontes de validação subjacentes. Example: `A123456789`. |

### Example Query

```json
{
  "documentType": "RUN",
  "documentNumber": "18562530-3",
  "serialNumber": "A123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "RUN",
    "documentNumber": "18.562.530-3",
    "serialNumber": "A123456789",
    "status": "Vigente"
  },
  "signature": {
    "dateTime": "April 9, 2026 4:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CLVAL1"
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
  "message": "documentType must be one of: [RUT, RUN]"
}
```

Este endpoint verifica a **vigência do documento** chileno **RUN** ou **RUT** usando o **número de série impresso** no documento físico, além do identificador. Use-o quando precisar confirmar que um **cartão** está **válido** (não apenas que o número existe) — por exemplo, em etapas de **KYC de alta confiança** ou **conformidade** que vão além de uma simples consulta de cédula.

Para verificação apenas por nome no registro civil sem número de série, use **[Verificação de identidade no Chile](/identity/chile)** (`v2/cl/cedula`).

## Referência da API

### Observações

- A string exata de `status` depende da redação do registro de origem; trate-a como um **indicador de vigência**, não como substituto de orientação jurídica.
- Colete o **`serialNumber`** do documento físico; sem ele, a validação não pode ser concluída contra o fluxo do **Registro Civil**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/validate/documents
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `serialNumber`
