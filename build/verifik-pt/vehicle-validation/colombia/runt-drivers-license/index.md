# RUNT — Carteira de motorista

> Consulte no RUNT Colômbia status, categorias e validade da CNH pelo documento do condutor.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-drivers-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/conductor`

Consulta a carteira de habilitação no RUNT com documentType e documentNumber. A resposta pode incluir situação da licença, categorias, certificados, solicitações e indicação de multas.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Um de CC, TI, CE, PA, PPT. Veja a tabela — PA é passaporte, PPT não é. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços nem pontos. Example: `123456789`. |
| `primerApellido` | `string` | Conditional | — | Primeiro sobrenome (mínimo de 2 caracteres). Obrigatório para PA. Opcional para CC, TI, CE e PPT. Omitir: a Verifik encontra o sobrenome (Premium). Enviar: preço Basic, o mesmo da v3. Para PA, envie sempre primerApellido. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "63535709",
    "fullName": "ARLETH PATRICIA RUEDA CORREA",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "B1",
        "status": "ACTIVA",
        "dueDate": "19/09/2034",
        "expeditionDate": "19/09/2024"
      }
    ],
    "infractions": {
      "tieneMultas": "NO"
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 7:29 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "3R2V0"
}
```

#### 200 (TI, fictício)

Valores fictícios. Uma resposta real usa os mesmos campos.

```json
{
  "data": {
    "documentType": "TI",
    "documentNumber": "1002003001",
    "fullName": "ANA MARIA EJEMPLO FICTICIO",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "A2",
        "status": "ACTIVA",
        "dueDate": "01/06/2034",
        "expeditionDate": "01/06/2024"
      }
    ]
  },
  "signature": {
    "dateTime": "January 15, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMP"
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
  "message": "missing documentType. missing documentNumber"
}
```

### Tipos de documento

Não envie `PPT` quando o RUNT mostrar **`P.`** — isso é **passaporte (`PA`)**. `PPT` é um visto/permissão migratória.

| Código | Nome completo | Quem possui | Rótulo RUNT | `primerApellido` |
| --- | --- | --- | --- | --- |
| **`CC`** | *Cédula de Ciudadanía* | Cidadãos colombianos (RG nacional) | `C.` | Opcional |
| **`TI`** | *Tarjeta de Identidad* | Tarjeta de identidad colombiana | — | Opcional. Sem sobrenome: os mesmos dados de `GET /v2/co/rui` e depois a consulta do condutor. Preço de tabela do condutor + preço de tabela do RUI. |
| **`CE`** | *Cédula de Extranjería* | Estrangeiros residentes na Colômbia | `E.` | Opcional |
| **`PA`** | *Pasaporte* (passaporte) | Portadores de passaporte | `P.` | **Obrigatório** |
| **`PPT`** | *Permiso por Protección Temporal* | Permissão temporária venezuelana — **não é passaporte** | `Y.` | Opcional |

### Observações

- A estrutura segue o retorno do **RUNT**.
- Tipos de documento validados neste endpoint: **`CC`**, **`TI`**, **`CE`**, **`PA`** (passaporte), **`PPT`**.
- `primerApellido` é obrigatório para **`PA`** e opcional para **`CC`**, **`TI`**, **`CE`**, **`PPT`**.
- `TI` sem `primerApellido` é cobrado como o preço de tabela do condutor mais o preço de tabela do RUI. Se o sobrenome não for resolvido, a resposta é 409 e não há cobrança de RUI.
- Enviar `primerApellido` na v2 cobra o preço Basic, o mesmo da v3.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/conductor
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `primerApellido`
