# Chile — Verificação de profissionais de saúde e médicos (SIS / RNPI)

> Verifique médicos, cirurgiões, dentistas, enfermeiros, parteiras, tecnólogos médicos e especialistas chilenos por RUT ou nome completo no registro nacional oficial de prestadores individuais de saúde (RNPI / Superintendencia de Salud).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/chile-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/health-worker`

Verifique médicos, cirurgiões, dentistas, enfermeiros, parteiras, tecnólogos médicos e especialistas chilenos por RUT ou nome completo no registro nacional oficial de prestadores individuais de saúde (RNPI). Também disponível pelo alias GET /v2/cl/medical-professional.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | Número do RUT chileno (por exemplo, 4738039-1 ou 12443604-4). Obrigatório se fullName for omitido. |
| `documentNumber` | `string` | Conditional | — | Alias de rut. Example: `4738039-1`. |
| `documentType` | `string` | No | — | Tipo de documento: RUT (padrão). |
| `fullName` | `string` | Conditional | — | Nome completo do profissional de saúde (mínimo de 3 caracteres). Obrigatório se o RUT for omitido. |

### Example Query

```json
{
  "documentNumber": "4738039-1",
  "documentType": "RUT"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "rut": "4738039-1",
    "documentType": "RUT",
    "documentNumber": "4738039-1",
    "fullName": "HERNANDEZ PARRA HECTOR",
    "profession": "MÉDICO CIRUJANO",
    "specialty": "CIRUGÍA GENERAL",
    "region": "BIOBÍO",
    "city": "CHILLÁN",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "rut": "4738039-1",
        "fullName": "HERNANDEZ PARRA HECTOR",
        "profession": "MÉDICO CIRUJANO",
        "specialty": "CIRUGÍA GENERAL",
        "category": "CONVENIO MÉDICOS",
        "entity": "RED NACIONAL DE PRESTADORES DE SALUD",
        "region": "BIOBÍO",
        "city": "CHILLÁN",
        "address": "CONSTITUCIÓN 664 OF. 214",
        "phone": "42-221469",
        "status": "ACTIVO",
        "source": "Datos.gob.cl / Registro Nacional de Prestadores de Salud"
      }
    ],
    "checkedSources": [
      "DATOS_GOB_CL_PRESTADORES_SALUD",
      "SUPERSALUD_RNPI_CHILE",
      "SERVICIOS_DE_SALUD_CHILE"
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
  "message": "Either rut (documentNumber) or fullName is required."
}
```

Valida e verifica médicos e prestadores individuais de saúde na República do Chile por **RUT (`documentNumber` ou `rut`)** ou **nome completo (`fullName`)**.

O serviço consulta o **Registro Nacional de Prestadores Individuales de Salud (RNPI)** oficial, mantido pela **Superintendencia de Salud (SIS)**, e fornece confirmação certificada de diplomas médicos, especialidades reconhecidas, instituições emissoras e situação do registro profissional.

- **Profissões de saúde certificadas:** valida médicos, cirurgiões (*médico cirujano*), dentistas (*cirujano dentista*), enfermeiros, parteiras, tecnólogos médicos e fisioterapeutas.
- **Especialidades médicas credenciadas:** confirma especialidades e subespecialidades médicas certificadas pela CONACEM ou por universidades reconhecidas.
- **Conformidade oficial:** essencial para clínicas, plataformas de telemedicina, seguradoras de saúde (FONASA / ISAPRE) e farmácias verificarem as credenciais dos profissionais.

---

## Referência da API

### Notas

- Use `rut` / `documentNumber` ou `fullName`.
- O RUT pode ser informado com ou sem pontos e hífen (por exemplo, `4.738.039-1` ou `4738039-1`).
- No modo sandbox, os RUTs de teste incluem `4738039-1` (Médico Cirujano - Cirugía General) e `12443604-4` (Médico Cirujano - Traumatología).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/health-worker
```

- Parâmetros de consulta: `rut`, `documentNumber`, `documentType`, `fullName`
