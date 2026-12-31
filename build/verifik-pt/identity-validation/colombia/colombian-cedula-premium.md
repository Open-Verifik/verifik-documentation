# Colômbia — Cédula nacional premium (CC)

> Confirme uma cédula colombiana (CC) com um perfil completo: você informa só o número, a Verifik encontra a data de expedição e devolve o mesmo registro rico da cédula extra. Usa mais créditos que a verificação básica.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity-validation/colombia/colombian-cedula-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/premium`

Resposta: retorna data (atributos de identidade retornados para o número informado), signature (metadados de certificação do payload) e id (identificador da requisição). HTTP 404 indica que não foi possível montar um registro completo para o número neste fluxo. HTTP 409 indica falha de validação de entrada (p. ex. comprimento de docume…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número da *Cédula de Ciudadanía* (CC). O servidor normaliza para somente dígitos; o comprimento deve ficar entre 5 e 10 caracteres (validação de API). |

### Sample Responses

#### 200

Forma ilustrativa (valores de exemplo, não pessoas reais):

```json
{
  "data": {
    "arrayName": [
      "GIVEN",
      "MIDDLE",
      "PATERNAL",
      "MATERNAL"
    ],
    "dateOfBirth": "1990-05-20",
    "documentNumber": "1234567890",
    "documentType": "CC",
    "expeditionDate": "2015-08-12",
    "expeditionPlace": {
      "municipio": "Município de exemplo",
      "departamento": "Departamento de exemplo"
    },
    "firstName": "GIVEN MIDDLE",
    "fullName": "GIVEN MIDDLE PATERNAL MATERNAL",
    "gender": "HOMBRE",
    "isAlive": true,
    "lastName": "PATERNAL MATERNAL"
  },
  "signature": {
    "dateTime": "April 21, 2026 9:34 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XXXXX"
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
  "message": "documentNumber maximum length: 10\n"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

**Finalidade:** **validar** uma **Cédula de Ciudadanía (CC)** perante **fontes oficiais** e retornar um **registro de identidade estruturado** para KYC e conformidade, e não apenas um sim/não sobre o número. A resposta consolida **nome conforme o cadastro**, **data de nascimento**, **local e data de expedição** e, quando houver, **gênero** e **sinal de vida**, com bloco de **certificação assinada**. **Apenas o número** é informado; a **data de expedição é resolvida no servidor** (sem tipo de documento ou data na requisição). Nível de detalhe **equivalente à cédula extra**. O **custo de créditos** é **maior** que o do **endpoint básico** devido à cadeia de resolução.

## Referência da API

### Preço dinâmico {#dynamic-pricing}

O endpoint padrão **`GET/POST /v2/co/cedula`** (cédula básica) participa da arquitetura de **Consulta Dinâmica** da Verifik. Na maioria dos casos você paga a **tarifa padrão**. Quando os caminhos de verificação padrão não retornam correspondência, um **caminho de verificação estendido** pode ser executado automaticamente. Se esse caminho retornar **HTTP 200**, aplica-se **preço dinâmico** e os créditos são deduzidos no **nível premium** dessa família de endpoints.

**Expectativa de preço:** da **tarifa padrão** da sua conta · até a **tarifa premium** (consulte seu plano ou Postman).

Passe **`includeCost=true`** em `/v2/co/cedula` para receber um objeto **`billing`** quando o preço dinâmico se aplicar. Consulte a [Política de faturamento e consumo de créditos — preços dinâmicos](/verifik-pt/legal/billing-policy#dynamic-pricing-billing).

### Premium direto vs preço dinâmico

Esta página documenta o **endpoint premium explícito** (`/v2/co/cedula/premium`). Chamá-lo diretamente sempre usa **precificação premium**.

O **preço dinâmico** descreve a escalada automática a partir de **`/v2/co/cedula`**; em caso de sucesso (**HTTP 200**), o **mesmo nível premium** desta rota é cobrado.

### Solicitação

#### GET

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/cedula/premium", {
	params: { documentNumber: "1234567890" },
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### POST

```javascript
import axios from "axios";

const { data } = await axios.post(
	"https://api.verifik.co/v2/co/cedula/premium",
	{ documentNumber: "1234567890" },
	{
		headers: {
			Accept: "application/json",
			Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
		},
	}
);
console.log(data);
```

### Relacionados

- [Cédula colombiana (básica)](/identity-validation/colombia/colombian-citizen) — `GET/POST /v2/co/cedula` (`CC` / `PPT`).
- Referência oficial em inglês: [Colombian cédula premium](https://docs.verifik.co/identity-validation/colombia/colombian-cedula-premium).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/premium
```

- Parâmetros de consulta: `documentNumber`
