# 🇨🇱 Chile — Registro de Bloqueio de Carteira de Motorista

> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/chile-driver-license-block/
"@context": "https://schema.org",
	"@type": "TechArticle",
	headline: "Verificação de bloqueio de carteira de motorista no Chile | Registro Civil | API Verifik",
	description:
		"Verifique se uma carteira de motorista chilena possui bloqueio nacional no Registro Civil: nome do titular, status do bloqueio, motivo e data.",
	articleSection: "Documentação da API",
	keywords: "Chile bloqueio carteira motorista, Registro Civil, bloqueo licencia conducir, API Verifik, conformidade de frota",
	about: {
		"@type": "Thing",
		name: "API de verificação de bloqueio de carteira de motorista"}};

# 🇨🇱 Chile — Registro de Bloqueio de Carteira de Motorista

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license/block`

Consulte o registro nacional de bloqueio de carteira de motorista do Registro Civil chileno por RUN: verifique se a CNH está bloqueada, nome do titular e detalhes do bloqueio para conformidade de frota e KYC.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | RUN chileno com dígito verificador (DV). Pontos e traços opcionais (18.347.440-5 ou 18347440-5). O dígito verificador deve ser válido. |

### Example Query

```json
{
  "documentNumber": "18347440-5"
}
```

### Sample Responses

#### 200 (Sem bloqueio)

```json
{
  "data": {
    "documentNumber": "18347440-5",
    "fullName": "MACÍAS IBARRA LEONARDO ANTONIO",
    "hasBlock": false,
    "blockStatusText": "NO SE REGISTRA BLOQUEO para los datos ingresados"
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B752U"
}
```

#### 200 (Bloqueada)

```json
{
  "data": {
    "documentNumber": "10000001-6",
    "fullName": "GONZÁLEZ PÉREZ JUAN CARLOS",
    "licenseNumber": "10000001",
    "hasBlock": true,
    "blockStatusText": "REGISTRA BLOQUEO",
    "block": {
      "date": "15/03/2024",
      "type": "JUDICIAL",
      "reason": "ORDEN JUDICIAL JUZGADO POLICIA LOCAL",
      "status": "REGISTRA BLOQUEO",
      "code": "1"
    }
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "A1B2C"
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Dígito verificador inválido)

```json
{
  "code": "invalid_check_digit",
  "message": "documentNumber has a check digit (DV) that does not match the RUN/RUT. Send the number with the correct check digit, or without it."
}
```

#### 409 (Dígito verificador ausente)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber must be a Chilean RUN with a valid check digit, e.g. 12345678-5"
}
```

Consulte o registro nacional de bloqueio de carteira de motorista do **Servicio de Registro Civil e Identificación** por RUN.

Diferente dos portais municipais que cobrem apenas uma comuna, este endpoint oferece **cobertura nacional** sobre bloqueios e suspensões de habilitação determinadas por tribunais ou autoridades civis em todo o Chile.

## Recursos

- **Registro Nacional**: Dados oficiais do Registro Civil e Identificación do Chile.
- **Status imediato de bloqueio**: Confirmação direta sobre suspensões (`hasBlock: true/false`).
- **Verificação do titular**: Retorna o nome completo registrado na habilitação.
- **Metadados de bloqueio**: Data do processo judicial, tipo e motivo da restrição.
- **Proteção por dígito verificador**: Validação prévia por Módulo 11 evitando consultas incorretas sem descontar créditos.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license/block
```

- Parâmetros de consulta: `documentNumber`
