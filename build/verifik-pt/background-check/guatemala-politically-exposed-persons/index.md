# Guatemala — Pessoas Politicamente Expostas (PEP)

> Consulte um Documento Personal de Identificación (DPI) ou um nome completo nos registros oficiais de pessoas politicamente expostas de Guatemala, conforme a Recomendação 12 do GAFI e a norma nacional de PLD/FT, com janela de 5 anos.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/guatemala-politically-exposed-persons/

Consulte se uma pessoa em **Guatemala** consta como pessoa politicamente exposta (PEP) pelo **Documento Personal de Identificación (DPI)** (`documentNumber`) ou pelo **nome legal completo** (`fullName`). A consulta segue a **Recomendação 12 do GAFI** e o marco nacional de PLD/FT abaixo, com uma **janela de 5 anos** para mandatos públicos encerrados.

- **Marco:** Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)
- **Autoridade:** Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)
- **Fonte principal:** Congreso de la República de Guatemala / Contraloría General de Cuentas / OpenSanctions PEP (GT) (`https://www.congreso.gob.gt`)

- Onboarding e diligência reforçada de PEP nacionais.
- Reconsulta periódica quando um mandato começa, muda ou termina.
- Busca por nome quando o documento nacional ainda não está no cadastro.

---

## Referência da API

### Ponto de acesso

```http
GET https://api.verifik.co/v2/gt/politically-exposed-persons
```

Uma chamada bem-sucedida devolve `country`, `jurisdiction`, `documentType`, `documentNumber`, `fullName`, `isPEP`, `isActivePep`, `isFormerPep`, `totalMatches`, `matchCount`, `categories`, `includeFormer`, `lookbackYears` (5), `matches`, `checkedSources`, `regulation` e `dateTime`. Cada correspondência inclui `position`, `entity`, `category`, `categoryDescription`, `status` (`ACTIVE` ou `FORMER_PEP`), `source` e `sourceUrl`. O indicador de decisão na raiz é `isPEP`. Cada correspondência usa `isPep`. Quem não é PEP também responde HTTP 200, com `isPEP` false e `totalMatches` 0.

### Cabeçalhos

| Nome | Valor |
| :--- | :--- |
| `Accept` | `application/json` |
| `Authorization` | `Bearer <seu_token>` |

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| :--- | :--- | :--- | :--- |
| `documentNumber` | string | Condicional | Documento Personal de Identificación (DPI). De 3 a 40 caracteres. Obrigatório se `fullName` for omitido. Aliases: `id`, `dni`, `cedula`. Exemplo: `GT-DPI-1958042100101`. |
| `fullName` | string | Condicional | Nome legal completo, de 3 a 160 caracteres. Obrigatório se `documentNumber` for omitido. Alias: `name`. Exemplo: `CESAR BERNARDO AREVALO DE LEON`. |
| `documentType` | string | Não | Tipo de documento, de 2 a 20 caracteres. O padrão é `DPI` e ele volta na resposta. |
| `includeFormer` | boolean | Não | Inclui mandatos encerrados dentro da janela de 5 anos. Padrão: `true`. Envie `false` para manter só papéis `ACTIVE`. Se o único achado for um ex-PEP, `isPEP` fica false e `matches` fica vazio. |

---

## Categorias PEP

Cada correspondência é classificada a partir do cargo em uma destas categorias:

| Categoria | Descrição |
| :--- | :--- |
| `HEAD_OF_STATE_OR_GOVERNMENT` | Chefe de Estado, chefe de Governo ou autoridade do gabinete executivo |
| `SENIOR_EXECUTIVE` | Alto funcionário do poder executivo ou ministro de gabinete |
| `LEGISLATIVE` | Membro do parlamento nacional ou da assembleia legislativa |
| `JUDICIAL_OR_OVERSIGHT` | Alta autoridade judicial, constitucional ou de controle superior |
| `DIPLOMATIC_MILITARY_OR_CENTRAL_BANK` | Alto funcionário diplomático, militar ou do banco central |
| `PUBLIC_OFFICIAL_PEP` | Pessoa politicamente exposta nos termos da Recomendação 12 do GAFI |

---

### Requisição

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/gt/politically-exposed-persons",
  params: {
    documentType: "DPI",
    documentNumber: "GT-DPI-1958042100101",
    includeFormer: true,
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <seu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/gt/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
params = {
    "documentType": "DPI",
    "documentNumber": "GT-DPI-1958042100101",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/gt/politically-exposed-persons?documentType=DPI&documentNumber=GT-DPI-1958042100101&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <seu_token>"
```

---

### Resposta

#### 200 (correspondência PEP)

```json
{
  "data": {
    "country": "GT",
    "jurisdiction": "Guatemala",
    "documentType": "DPI",
    "documentNumber": "GT-DPI-1958042100101",
    "fullName": "CESAR BERNARDO AREVALO DE LEON",
    "isPEP": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "matchCount": 1,
    "categories": [
      "HEAD_OF_STATE_OR_GOVERNMENT"
    ],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [
      {
        "id": "sandbox-pep-gt-active",
        "fullName": "CESAR BERNARDO AREVALO DE LEON",
        "aliases": [],
        "country": "GT",
        "countries": [
          "GT"
        ],
        "documentNumber": "GT-DPI-1958042100101",
        "birthDate": null,
        "position": "PRESIDENTE CONSTITUCIONAL DE LA REPÚBLICA DE GUATEMALA",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE GUATEMALA",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2024-01-14",
        "endDate": null,
        "lastSeen": "2026-11-27",
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": true,
        "score": 100,
        "matchType": "identifier",
        "dataset": "peps",
        "source": "Congreso de la República de Guatemala / Contraloría General de Cuentas / OpenSanctions PEP (GT)",
        "sourceUrl": "https://www.congreso.gob.gt"
      }
    ],
    "checkedSources": [
      "CONGRESO_GOB_GT",
      "CGC_PROBIDAD_GT",
      "OPENSANCTIONS_PEP_GT"
    ],
    "regulation": {
      "framework": "Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)",
      "lookbackYears": 5,
      "authority": "Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (sem correspondência)

```json
{
  "data": {
    "country": "GT",
    "jurisdiction": "Guatemala",
    "documentType": "DPI",
    "documentNumber": "55555555",
    "fullName": "JUAN CARLOS CIUDADANO NO PEP",
    "isPEP": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "matchCount": 0,
    "categories": [],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [],
    "checkedSources": [
      "CONGRESO_GOB_GT",
      "CGC_PROBIDAD_GT",
      "OPENSANCTIONS_PEP_GT"
    ],
    "regulation": {
      "framework": "Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)",
      "lookbackYears": 5,
      "authority": "Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (não encontrado no sandbox)

```json
{
  "code": "NotFound",
  "message": "404:NotFound"
}
```

#### 409 (parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or fullName must be provided."
}
```

---

## Sondas de sandbox

Com a conta em modo sandbox, estes valores são determinísticos:

| Número do documento | Nome completo | includeFormer | Resultado |
| :--- | :--- | :--- | :--- |
| `GT-DPI-1958042100101` | `CESAR BERNARDO AREVALO DE LEON` | `true` | PEP ativa (`isPEP` true, categoria `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `CESAR BERNARDO AREVALO DE LEON` | `true` | PEP ativa (o mesmo fixture do documento `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Ex-PEP (`isFormerPep` true) quando `includeFormer` é true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Resultado limpo quando `includeFormer` é false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Não PEP (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (somente sonda de sandbox) |

---

### Observações

- Envie `documentNumber` ou `fullName`. Os aliases do documento são `id`, `dni` e `cedula`. O alias do nome é `name`. Se nenhum estiver presente, a API responde 409 `MissingParameter` com a mensagem `Either documentNumber or fullName must be provided.`
- `includeFormer` é true por padrão. Ex-mandatários dentro da janela de 5 anos voltam com `status` `FORMER_PEP`, `isFormerPep` true e `isPEP` true. `false` descarta essas linhas e deixa só papéis ativos.
- `documentType` assume `DPI` por padrão. `jurisdiction` na carga é o rótulo do registro `Guatemala`. `regulation.lookbackYears` é 5.
- Acerto ativo no sandbox: documento `GT-DPI-1958042100101` ou nome `CESAR BERNARDO AREVALO DE LEON`, e também o documento `10000001`. Ex-PEP: documento `10000002` ou um nome que contenha `PEP FORMER`, `EX MINISTRO` ou `FORMER MINISTER`. Limpo: documento `55555555` com o nome `JUAN CARLOS CIUDADANO NO PEP`. Um documento que contenha `99999404`, ou um nome que contenha `NOTFOUND`, responde 404 no sandbox. Uma ausência em produção é HTTP 200 com `isPEP` false, não 404.
- Esta rota consulta apenas Guatemala (`GT`). Para uma busca transfronteiriça use [PEP global](/verifik-pt/background-check/world-politically-exposed-persons).
- `checkedSources` lista as chaves de registro consultadas para esta jurisdição. `regulation.framework` e `regulation.authority` identificam a base de PLD/FT devolvida com o resultado.
