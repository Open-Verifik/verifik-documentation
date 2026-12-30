# Estados Unidos — Verificação de identidade e empresário individual (KYC)

> A verificação de identidade e de empresário individual de Estados Unidos consulta uma pessoa ou empresário individual na fonte oficial deste identificador (NPI). Envie esse número em `documentNumber`. Use quando o onboarding precisa do nome legal, do status de registro e dos atributos de identidade que a fonte publica.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/united-states-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/us/citizen`

Consulte a fonte oficial de identidade e de empresário individual de Estados Unidos com documentNumber. documentType escolhe a família do identificador (NPI). Uma resposta bem-sucedida inclui o nome legal, o status de registro, o identificador enviado e os atributos oficiais de identidade que a fonte publica. Serve para o KYC de uma pe…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número oficial de identidade ou de contribuinte da pessoa ou do empresário individual (NPI). Example: `1234567893`. |
| `documentType` | `string` | No | — | Identificador do tipo de documento. O padrão é NPI. |

### Example Query

```json
{
  "documentType": "NPI",
  "documentNumber": "1234567893"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "NPI",
    "documentNumber": "1234567893",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Austin",
      "postalCode": "78701",
      "country": "United States"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Não autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registro indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

A **verificação de identidade e de empresário individual de Estados Unidos** consulta uma pessoa ou empresário individual na fonte oficial deste identificador (NPI). Envie esse número em `documentNumber`. Use quando o onboarding precisa do nome legal, do status de registro e dos atributos de identidade que a fonte publica.

`documentNumber` é obrigatório. `documentType` tem o padrão `NPI`. Omita-o para manter esse padrão ou envie `NPI` de forma explícita.

## O que o registro devolve

- Nome legal da pessoa ou do empresário individual
- Status de registro
- Identificador consultado
- Atributos oficiais de identidade publicados pela fonte

## Casos de uso

- Confirmar um empresário individual ou uma pessoa registrada em Estados Unidos durante o onboarding.
- Cruzar o nome legal do cadastro com o identificador oficial.
- Guardar o status de registro e os atributos de identidade que a fonte oficial publica.

---

## Referência da API

### Observações

- **Formato do identificador.** O NPI é o National Provider Identifier de 10 dígitos de um profissional individual ou empresário individual. Envie apenas esses dígitos. Esta rota consulta o registro NPI.
- Identificador do tipo de documento. O padrão é `NPI`.
- O rótulo de status do exemplo ilustra o campo. O registro ao vivo devolve o próprio rótulo, que pode estar no idioma local.
- Envie `documentNumber` e, quando precisar nomear a família do identificador, `documentType`. Esses são os parâmetros de cliente desta rota.
- O JSON de exemplo ilustra os campos acima. Uma chamada ao vivo devolve a ficha do registro para o identificador enviado.

---

## Testes no sandbox

Com a conta em modo sandbox, os mesmos parâmetros exercitam esta rota. A tabela descreve a resposta documentada para cada caso.

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "NPI"`, `documentNumber: "1234567893"` | 200 com nome legal, status, identificador e endereço ou atributos de identidade quando a fonte possui o número. |
| **Sem documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` quando `documentNumber` é omitido. |
| **Número desconhecido** | `documentNumber: "000000000"` | 404 `NotFound` quando o registro não tem ficha para esse número. |

401 quando o token bearer está ausente ou é recusado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/us/citizen
```

- Parâmetros de consulta: `documentNumber`, `documentType`
