# Panamá — Verificação de profissionais de saúde e médicos (MINSA / Consejo Técnico de Salud)

> Verifique médicos, especialistas, dentistas, enfermeiros, farmacêuticos e tecnólogos médicos panamenhos por Cédula ou nome completo nos registros oficiais de pessoal e de profissionais de saúde do Ministério da Saúde (MINSA).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/panama-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/health-worker`

Verifique médicos, especialistas, dentistas, enfermeiros, farmacêuticos e tecnólogos médicos panamenhos por Cédula ou nome completo nos registros oficiais do Ministério da Saúde (MINSA). Também disponível pelo alias GET /v2/pa/medical-professional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | Cédula panamenha (por exemplo, 8-224-2444 ou 8-0224-02444). Obrigatória se fullName for omitido. |
| `documentNumber` | `string` | Conditional | — | Alias de cedula. Parâmetro padrão de número do documento. Example: `8-224-2444`. |
| `documentType` | `string` | No | — | Tipo de documento: CEDULA (padrão) ou CCPA. |
| `fullName` | `string` | Conditional | — | Nome completo do profissional de saúde (mínimo de 3 caracteres). Obrigatório se o número do documento for omitido. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "documentType": "CEDULA"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "cedula": "8-224-2444",
    "cedulaPadded": "8-0224-02444",
    "documentType": "CEDULA",
    "documentNumber": "8-224-2444",
    "fullName": "LOURDES N SUAREZ",
    "position": "MEDICO ESPECIALISTA I",
    "professionCategory": "MÉDICO ESPECIALISTA",
    "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
    "startDate": "14-01-1993",
    "contractStatus": "PERMANENTE",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "cedula": "8-224-2444",
        "cedulaPadded": "8-0224-02444",
        "fullName": "LOURDES N SUAREZ",
        "position": "MEDICO ESPECIALISTA I",
        "professionCategory": "MÉDICO ESPECIALISTA",
        "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
        "employeeNumber": "42080",
        "startDate": "14-01-1993",
        "contractStatus": "PERMANENTE",
        "status": "ACTIVO",
        "source": "Ministerio de Salud de Panamá (MINSA) - Registro Oficial de Personal de Salud"
      }
    ],
    "checkedSources": [
      "MINSA_PANAMA_REGISTRO_PERSONAL_SALUD",
      "CONSEJO_TECNICO_SALUD_PANAMA"
    ],
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Health worker record not found for the provided identifier."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either cedula (documentNumber) or fullName is required."
}
```

Valida e obtém os dados de registro de médicos, especialistas, dentistas, enfermeiros, farmacêuticos e tecnólogos médicos no Panamá. As consultas podem ser feitas por **Cédula (`documentNumber` ou `cedula`)** ou por **nome completo (`fullName`)**.

A verificação consulta os registros oficiais mantidos pelo Ministério da Saúde (*Ministerio de Salud — MINSA*) e pelo Conselho Técnico de Saúde (*Consejo Técnico de Salud*), retornando situação profissional, categoria, cargo, instituição e data de início.

- **Cobertura nacional:** abrange instituições públicas de saúde, pessoal médico e profissionais licenciados em toda a República do Panamá.
- **Identificação de várias profissões:** identifica clínicos gerais, médicos especialistas, odontólogos, enfermeiros registrados e profissionais de farmácia.
- **Consistência de identidade:** valida os formatos oficiais da Cédula panamenha (padrão `X-XXX-XXXX` e com zeros à esquerda `X-XXXX-XXXXX`).

---

## Referência da API

### Notas

- Use `cedula` / `documentNumber` ou `fullName` em cada consulta.
- Os números de cédula panamenhos são aceitos com hífens (`8-224-2444`), com zeros à esquerda (`8-0224-02444`) ou somente com dígitos.
- No modo sandbox (`isSandbox`), use as cédulas de teste `8-224-2444` (Médico Especialista) ou `8-222-1461` (Odontólogo).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/pa/health-worker
```

- Parâmetros de consulta: `cedula`, `documentNumber`, `documentType`, `fullName`
