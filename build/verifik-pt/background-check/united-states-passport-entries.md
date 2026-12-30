# Estados Unidos - Passaporte e entradas nos EUA

> Consulte entradas e saídas dos EUA vinculadas ao passaporte usando os dados do viajante e do passaporte
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/united-states-passport-entries/

### Endpoint

**GET** `https://api.verifik.co/v2/passport/us/entries`

Envie firstName, lastName, dateOfBirth, passportNumber e passportCountry como parâmetros de consulta. O formato da data deve seguir seu contrato de integração (geralmente YYYY-MM-DD ou dd/mm/yyyy).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `firstName` | `string` | Yes | — | Nome do viajante conforme consta no passaporte. Example: `JOHN`. |
| `lastName` | `string` | Yes | — | Sobrenome do viajante conforme consta no passaporte. Example: `DOE`. |
| `dateOfBirth` | `string` | Yes | — | Data de nascimento (use o formato definido para o seu projeto). Example: `1990-01-15`. |
| `passportNumber` | `string` | Yes | — | Número do passaporte legível por máquina. Example: `P12345678`. |
| `passportCountry` | `string` | Yes | — | País emissor do passaporte (código ISO ou nome do país, conforme a integração). Example: `CO`. |

### Example Query

```json
{
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "passportNumber": "P12345678",
  "passportCountry": "CO"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMPLE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Use este endpoint para solicitar o **histórico de viagens aos EUA vinculado ao passaporte** (entradas e saídas) em fluxos de triagem e conformidade. Informe os dados de identidade do viajante e os identificadores do passaporte como parâmetros de consulta.

## Referência da API

### Notas

- A **disponibilidade** deste produto pode ser restrita; confirme com sua equipe de conta antes do uso em produção.
- Os **formatos dos campos** (especialmente `dateOfBirth`) devem seguir o contrato usado pela sua integração com a Verifik.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/passport/us/entries
```

- Parâmetros de consulta: `firstName`, `lastName`, `dateOfBirth`, `passportNumber`, `passportCountry`
