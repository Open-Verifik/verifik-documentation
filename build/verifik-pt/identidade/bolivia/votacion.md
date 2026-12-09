# Bolívia - Local de Votação

> Consulte o registro eleitoral oficial da Bolívia (OEP Yo Participo) por CI e data de nascimento. Devolve local de votação, mesa, habilitação eleitoral e dados de residência.
> Canonical docs: https://docs.verifik.co/verifik-pt/identidade/bolivia/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/votacion`

Consulte o registro eleitoral oficial da Bolívia (OEP Yo Participo) por CI e data de nascimento. Devolve local de votação, mesa, habilitação eleitoral e dados de residência.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer \<token\>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `String` | Yes | — | Tipo de documento. Valor permitido: CI. |
| `documentNumber` | `String` | Yes | — | Número de CI boliviana sem código de expedição (5–13 caracteres). |
| `dateOfBirth` | `String` | Yes | — | Data de nascimento no formato DD/MM/AAAA. |
| `force` | `String` | No | — | Defina como true para ignorar o cache e buscar dados atualizados. |

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CI",
    "documentNumber": "4511200",
    "fullName": "LIDIA IRIARTE TORREZ",
    "votingStatus": "USTED ESTA HABILITADO/A PARA VOTAR",
    "country": "BOLIVIA",
    "department": "Cochabamba",
    "locality": "Cercado, Cochabamba",
    "election": "Elecciones Generales 2026",
    "pollingPlace": "Unidad Educativa Santa Maria Micaela",
    "pollingTable": "18"
  },
  "signature": {
    "dateTime": "July 2, 2026 3:00 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing dateOfBirth\n"
}
```

Verifik consulta **Yo Participo (OEP)** usando **CI** e **data de nascimento**. Use este endpoint para **verificação eleitoral**, **integração de eleitores** e fluxos de **conformidade** quando os dados OEP forem permitidos.

Devolve detalhes do local de votação quando a fonte os fornece:

- **`documentType`** — valor permitido: **CI**
- **`documentNumber`** — número de cédula de identidade boliviana (**5–13** caracteres)
- **`dateOfBirth`** — data de nascimento no formato **DD/MM/AAAA** (deve coincidir com os registros OEP)
- **`fullName`** — nome completo do cidadão no registro eleitoral
- **`votingStatus`** — se o cidadão está habilitado para votar
- **`department`**, **`locality`**, **`pollingPlace`**, **`pollingTable`** — campos de localização eleitoral
- **`election`** — rótulo de eleição ou nota de atualização do registro quando fornecido
- **Campos opcionais** — `isJury`, `jurySortDate`, `politicalMembership`, `latitude`, `longitude` quando incluídos pela fonte
- Resposta **assinada** pela Verifik

### Solicitação

#### JavaScript

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/bo/votacion", {
  params: {
    documentType: "CI",
    documentNumber: "4511200",
    dateOfBirth: "27/03/1978",
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/bo/votacion"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CI", "documentNumber": "4511200", "dateOfBirth": "27/03/1978"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Notas

- **`documentType`** deve ser **`CI`**; **`dateOfBirth`** é obrigatória e deve coincidir com os registros OEP.
- Campos opcionais de jurado, militância e coordenadas aparecem apenas quando a fonte HTML/JSON os inclui.
- Use **`force=true`** quando precisar ignorar registros em cache no MongoDB.
- Trate as respostas como **dados pessoais sensíveis**; cumpra a legislação de privacidade aplicável.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/bo/votacion
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`, `force`
