# 🇨🇴 Colômbia — PEP (Permissão Especial de Permanência)

> Consulte o PEP junto à Migración Colombia.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-pep-id/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/pep`

Envie documentNumber e expeditionDate (DD/MM/YYYY) na query. O mesmo payload em POST (JSON).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número PEP, somente dígitos. 15 dígitos (comprimento fixo na Colômbia). Exemplo: 123456789012345. |
| `expeditionDate` | `string` | Yes | — | Data de expedição DD/MM/AAAA (ex. 10/10/2024). Deve coincidir com o documento. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "10/10/2024"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "PEP",
    "documentNumber": "123456789012345",
    "status": "VIGENTE",
    "fullName": "MATEO VERIFIK"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "tnlkb"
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
  "message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

### Requisitos do documento

**Para quem?** **Nacionais venezuelanos** na Colômbia com *Permiso Especial de Permanencia* (**PEP**) — **permissão de imigração**, não triagem PLD de pessoa politicamente exposta (veja [PEP colombiano (PLD)](/verifik-pt/identity-validation/colombia/colombian-politically-exposed-persons)).

| Campo | Orientação |
| --- | --- |
| **`documentNumber`** | Número PEP, **somente dígitos**. Na Colômbia este número tem **sempre 15 dígitos**. Envie os 15 dígitos sem espaços ou pontuação. Exemplo: `123456789012345`. |
| **`expeditionDate`** | Data de expedição **`DD/MM/AAAA`** (ex. `10/10/2024`). Obrigatória. |

Comparação completa: [Guia de documentos de identidade](/verifik-pt/identity-validation/colombia/colombia-identity-documents-guide).

### Notas

- Data em **`DD/MM/YYYY`**.
- **`GET`** e **`POST`** usam o mesmo fluxo.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/pep
```

- Parâmetros de consulta: `documentNumber`, `expeditionDate`
