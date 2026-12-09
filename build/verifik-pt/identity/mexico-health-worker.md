# México — Licença de profissional de saúde

> Confirme que uma pessoa possui uma licença profissional mexicana da área da saúde. Quem tem apenas licenças fora da saúde recebe 404.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/mexico-health-worker/

Confirma que uma pessoa possui pelo menos uma licença profissional da área da saúde no registro oficial de profissionais. Aplicam-se os mesmos modos de consulta de [Licença profissional](/verifik-pt/identity/mexico-cedula-profesional): CURP, número da licença ou nome. As licenças fora da área da saúde são removidas do resultado.

Os títulos da área da saúde incluem medicina, enfermagem, odontologia, farmácia, nutrição, psicologia clínica, psiquiatria, obstetrícia, fisioterapia e optometria. A medicina veterinária está excluída. Uma pessoa que possui apenas licenças fora da área da saúde recebe **404**.

Trata-se de triagem de credencial, não de prova de identidade. Para todas as licenças, use [Licença profissional](/verifik-pt/identity/mexico-cedula-profesional). Para o registro civil, use [Cidadão mexicano (CURP)](/verifik-pt/identity/mexico).

## API reference

### Endpoint

```
https://api.verifik.co/v2/mx/health-worker
```

Uma correspondência retorna os mesmos campos de identidade do endpoint geral de licenças, mais `isHealthWorker: true` e `nonHealthCount` (quantas licenças fora da área da saúde foram deixadas de lado). `cedulas` contém apenas as licenças da área da saúde.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

Envie `documentType` + `documentNumber`, ou `firstName` + `lastName`. Não misture os dois modos.

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `documentType` | string | Modo documento | `CURP` ou `CEDULA` (sem diferenciar maiúsculas). O CURP é o preferido para contratação na área da saúde. | `CURP` |
| `documentNumber` | string | Com `documentType` | Um CURP de 17–18 caracteres ou um número de licença. | `LOPE900501HDFGRN01` |
| `firstName` | string | Modo nome | Nomes próprios. 2–80 caracteres. | `ANA` |
| `lastName` | string | Modo nome | Os dois sobrenomes, o paterno primeiro. 2–80 caracteres. | `LOPEZ RUIZ` |

### How matching works

A consulta é a mesma do endpoint geral de licenças e, em seguida, aplica-se um filtro de saúde.

- **CURP** tenta uma correspondência direta (`matchMethod: "curp"`) e, depois, um fallback por nome exato sem custo adicional (`matchMethod: "curp_to_name"`).
- **CEDULA** é uma correspondência exata do número da licença. Uma licença fora da área da saúde retorna **404**.
- **Nome** é uma correspondência exata do nome completo. Se nenhuma das licenças correspondentes for um título da área da saúde, a resposta é **404**.
- `nonHealthCount` é o número de licenças encontradas e excluídas. `isHealthWorker` é `true` sempre que este endpoint retorna 200.

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/mx/health-worker", {
  params: {
    documentType: "CURP",
    documentNumber: "LOPE900501HDFGRN01",
  },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/health-worker"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CURP", "documentNumber": "LOPE900501HDFGRN01"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": ["ANA", "LOPEZ", "RUIZ"],
    "cedulas": [
      {
        "curp": "LOPE900501HDFGRN01",
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "10050101",
        "licenseType": "C1",
        "profession": "LICENCIATURA COMO MEDICO CIRUJANO",
        "registrationYear": 2019,
        "title": "LICENCIATURA COMO MEDICO CIRUJANO"
      }
    ],
    "curp": "LOPE900501HDFGRN01",
    "documentNumber": "LOPE900501HDFGRN01",
    "documentType": "CURP",
    "firstName": "ANA",
    "fullName": "ANA LOPEZ RUIZ",
    "lastName": "LOPEZ RUIZ",
    "matchMethod": "curp",
    "matchNote": null,
    "isHealthWorker": true,
    "nonHealthCount": 1
  },
  "signature": {
    "dateTime": "October 20, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType and documentNumber, or firstName and lastName, are required"
}
```

#### 409 (unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

### Notes

- **404** significa que nenhuma licença da área da saúde foi encontrada. Isso inclui um CURP válido sem nenhuma licença e uma pessoa que possui apenas licenças fora da área da saúde (por exemplo, direito).
- No Smart Batch, esse 404 é um resultado de triagem concluído, não uma linha com falha.
- Os resultados ficam em cache por até 7 dias.
- O CURP de sandbox `LOPE900501HDFGRN01` retorna uma licença de medicina e `nonHealthCount: 1`.
- Um CURP que contém `000003` (por exemplo `LOPE000003MDFRRN03`) retorna a licença da área da saúde do fallback por nome.
- `documentType=CEDULA` e `documentNumber=10000002` retornam uma licença de enfermagem. `10000001` é apenas direito e retorna **404**.
- O CURP `LOPE900404HDFNTF01`, um CURP que contém `000002` e `lastName=NOTFOUND` retornam **404**.
- Um CURP com menos de 17 ou mais de 18 caracteres, ou um `documentType` inválido, retorna **409** `MissingParameter`.
- Quando o registro não puder ser consultado, a resposta é **409** `Endpoint_out_of_service`. Tente novamente mais tarde.
- Relacionados: [Licença profissional](/verifik-pt/identity/mexico-cedula-profesional), [Cidadão mexicano (CURP)](/verifik-pt/identity/mexico), [Validação INE](/verifik-pt/identity/mexico-ine).
