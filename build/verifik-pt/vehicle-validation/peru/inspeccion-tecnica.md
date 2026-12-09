# Peru - Certificado de inspeção técnica veicular (CITV)

> Consulte os certificados de inspeção técnica veicular (CITV) do MTC do Peru pela placa via GET /v2/pe/vehiculo/inspeccion-tecnica. Retorna a empresa certificadora, o número, a vigência, o resultado e o estado.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/peru/inspeccion-tecnica/

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

Consulte os certificados de inspeção técnica veicular (**CITV**) registrados no Ministério de Transportes do Peru (**MTC**) para uma **`placa`**. A resposta indica se um certificado foi encontrado (`found`), se algum está vigente (`hasValidCertificate`), o certificado mais recente (`latestCertificate`) e todos os certificados devolvidos pela fonte (`certificates`).

### Cabeçalhos

| Nome          | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parâmetros

| Nome    | Tipo   | Obrigatório | Descrição                                                                 | Exemplo  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | Sim      | Placa do veículo, de 5 a 8 letras ou dígitos, sem espaços. Exemplo: `V0R660`.  | `V0R660` |
| `force` | boolean | Não      | Opcional. Envie `true` ou `1` para ignorar o resultado armazenado e consultar o MTC novamente.  | `true` |

### Requisição

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica',
  params: { plate: 'V0R660' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <seu_token>',
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
conn.request("GET", "/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <seu_token>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else { return }
  print(String(data: data, encoding: .utf8)!)
}
task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <seu_token>');
$response = $request->send();
echo $response->getBody();
```

### Resposta

#### 200

```json
{
  "data": {
    "certificates": [
      {
        "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
        "certificateNumber": "C-2026-365-657-000392",
        "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
        "documentType": "NRO DE CERTIFICADO",
        "observations": "Sin observaciones",
        "plate": "V0R660",
        "result": "APROBADO",
        "scope": "NINGUNO",
        "serviceType": "PARTICULAR",
        "status": "VIGENTE",
        "validFrom": "08/03/2026",
        "validUntil": "08/03/2027"
      }
    ],
    "found": true,
    "hasValidCertificate": true,
    "latestCertificate": {
      "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
      "certificateNumber": "C-2026-365-657-000392",
      "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
      "documentType": "NRO DE CERTIFICADO",
      "observations": "Sin observaciones",
      "plate": "V0R660",
      "result": "APROBADO",
      "scope": "NINGUNO",
      "serviceType": "PARTICULAR",
      "status": "VIGENTE",
      "validFrom": "08/03/2026",
      "validUntil": "08/03/2027"
    },
    "plate": "V0R660"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### Notas

- Envie `plate` sem espaços nem hífens (de 5 a 8 caracteres alfanuméricos).
- `hasValidCertificate` é `true` quando pelo menos um certificado tem estado `VIGENTE`.
- `latestCertificate` é o primeiro certificado devolvido pelo MTC. `certificates` lista todos os registros dessa placa. `V0R660` tem hoje dois certificados vigentes.
- Uma placa sem certificado, ou uma placa que não tenha de 5 a 8 letras ou dígitos, retorna **404**.
- Quando a fonte do MTC está indisponível, a API retorna **409** com `Endpoint_out_of_service`.
- No **modo sandbox**, `ABC10001` retorna um certificado vigente (`VIGENTE`) e `ABC10002` um certificado vencido (`VENCIDO`).
