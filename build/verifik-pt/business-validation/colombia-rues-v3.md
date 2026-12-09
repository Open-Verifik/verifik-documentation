# 🇨🇴 Colômbia — Consulta RUES empresa (v3)

> Consulte o registro RUES colombiano por NIT e categoria via GET /v3/co/rues.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/colombia-rues-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/rues`

GET apenas com parâmetros de consulta nesta rota. Para o extrato completo, use GET /v3/co/rues-complete (mesmos parâmetros).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Deve ser NIT. |
| `documentNumber` | `string` | Yes | — | Dígitos do NIT (pontuação removida no servidor). |
| `category` | `string` | Yes | — | Linha RUES obrigatória. Uma de RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS. |

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "EXAMPLE SAS",
    "documentNumber": "800096561",
    "documentType": "NIT",
    "fullNit": "800096561-7",
    "location": "…",
    "organizationType": "…",
    "status": "ACTIVA",
    "category": "RM",
    "registration": "…",
    "chamberCode": "…"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "documentType must be [NIT]"
}
```

A Verifik consulta o **RUES** (*Registro Único Empresarial y Social*) de uma entidade jurídica colombiana usando **`NIT`**, uma **categoria de registro** e retorna um **registro básico normalizado** para essa categoria (registro mercantil, proponente RUP, turismo, entidades sem fins lucrativos, etc.). Esta é a integração **leve** **`/v3/co/rues`**; use **`/v3/co/rues-complete`** quando precisar do **dossiê completo** (representantes, atividades econômicas, estabelecimentos e mais).

## Qual endpoint usar?

| | **`GET /v3/co/rues`** (esta API) | **`GET /v3/co/rues-complete`** |
| --- | --- | --- |
| **Finalidade** | **Resumo** rápido por categoria de registro | **Dossiê** completo da empresa |
| **Campos típicos** | Campos principais por categoria (nome, NIT, status, câmara, etc.) | Blocos completos do registro, incluindo representantes e atividades |
| **Parâmetros** | `documentType` (**`NIT`**), `documentNumber`, `category` obrigatória | **Mesmos** |
| **Preço no catálogo** | Mais baixo (ex.: **0,2** créditos / **0,3** SmartCheck) | Mais alto (ex.: **0,3** créditos / **0,4** SmartCheck) |

Consulte [RUES empresa completa (v3)](/verifik-pt/business-validation/rues-complete-v3) para o extrato completo.

## O que esta API retorna

- Campos de **resumo** específicos da categoria (ex.: para **RM**: razão social, NIT com DV, câmara, estado da matrícula, tipo de organização — veja respostas ao vivo)
- Dados mapeados pelo esquema de resposta RUES usado na integração
- **Cache** pode ser aplicado
- Uma resposta Verifik **assinada**

## Referência da API

### Solicitação

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/co/rues", {
	params: {
		documentType: "NIT",
		documentNumber: "800096561",
		category: "RM",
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
import os, requests

url = "https://api.verifik.co/v3/co/rues"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "800096561", "category": "RM"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

## Recursos

- Validação **somente NIT** na camada da API
- Seleção de **categoria** para RM, PROP, turismo (RNT), ESAL, etc.
- Integração API RUES elastic **v3** (veja comentários do módulo para comportamento por categoria)

## Casos de uso

- **KYB** e triagem de **fornecedores**
- **Confirmação no registro** antes de uma consulta RUES Complete completa

### Notas

- **`category`** é obrigatória. Valores: **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**.
- Este endpoint retorna um **resumo**, não o dossiê RUES completo. Para representantes, atividades e estabelecimentos, use **`GET /v3/co/rues-complete`** ([RUES Complete (v3)](/verifik-pt/business-validation/rues-complete-v3)).
- Alguns códigos de categoria aceitos pela validação podem seguir um **caminho legado** no módulo; se os resultados parecerem inesperados, confirme a categoria com o suporte ou tente **`RM`** / **`rues-complete`**.
- **`/v2/co/rues`** existe para integrações antigas; prefira **v3** para novos projetos.
- Disponibilidade do RUES e comportamento de captcha/limitação podem produzir erros **404** / **409** / **5xx** conforme o estado upstream.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/co/rues
```

- Query params: `documentType`, `documentNumber`, `category`
