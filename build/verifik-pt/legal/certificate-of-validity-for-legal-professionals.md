# 🇨🇴 Certificado de validade (profissionais jurídicos)

> Consulte a vigência do certificado de profissionais jurídicos na Colômbia (CC/CE, quality).

> Canonical docs: https://docs.verifik.co/verifik-pt/legal/certificate-of-validity-for-legal-professionals/
### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

Verifica o **certificado e a vigência** de profissionais jurídicos na Colômbia. Envie **`documentType`** (**`CC`** ou **`CE`**), **`documentNumber`** e **`quality`** (ex.: **`ABG`**, **`JUEZPAZ`**, **`LT`**) na **query**. O campo **`encalidad`** segue a grafia da API.

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `documentType` | string | yes | Apenas `CC` ou `CE`. |
| `documentNumber` | string | yes | Número do documento a consultar. |
| `quality` | string | yes | Código da categoria (ex.: `ABG`, `JUEZPAZ`, `LT`). |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/certificado/vigencia", {
	params: { documentType: "CC", documentNumber: "123456789", quality: "ABG" },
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

url = "https://api.verifik.co/v2/co/rama/certificado/vigencia"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CC", "documentNumber": "123456789", "quality": "ABG"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Resposta

#### 200

```json
{
	"data": {
		"certificado": "",
		"documentNumber": "123456789",
		"documentType": "CC",
		"encalidad": "Abogado",
		"estado": "Vigente",
		"fechaCreacion": "30/05/2014",
		"fechaExpedicion": "2014/05/30",
		"idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
		"motivoNoVigencia": " - ",
		"numeroTarCarLice": "123456",
		"observacionesPenaAccesoria": null
	},
	"signature": {
		"dateTime": "April 5, 2024 2:17 PM",
		"message": "Certified by Verifik.co"
	},
	"id": "CHKEH"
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
	"message": "Erro de validação (parâmetro ausente ou inválido, ou documentType diferente de CC/CE)."
}
```

### Notas

- Somente **`CC`** e **`CE`** são aceitos para **`documentType`** (não NIT).
