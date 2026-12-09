# México — Pessoas Politicamente Expostas (PEP)

> Consulte um CURP mexicano ou um nome completo nos registros oficiais de pessoas politicamente expostas de México, conforme a Recomendação 12 do GAFI e a norma nacional de PLD/FT, com janela de 5 anos.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/mexico-politically-exposed-persons/

Consulte se uma pessoa em **México** consta como pessoa politicamente exposta (PEP) pelo **CURP mexicano** (`documentNumber`) ou pelo **nome legal completo** (`fullName`). A consulta segue a **Recomendação 12 do GAFI** e o marco nacional de PLD/FT abaixo, com uma **janela de 5 anos** para mandatos públicos encerrados.

- **Marco:** Disposiciones de Carácter General LFPIORPI / Lista de Personas Políticamente Expuestas Nacionales (SHCP / UIF)
- **Autoridade:** Unidad de Inteligencia Financiera (UIF - SHCP) / Secretaría Ejecutiva del Sistema Nacional Anticorrupción (SESNA)
- **Fonte principal:** Plataforma Digital Nacional (PDN) Sistema 1 / DeclaraNet / OpenSanctions PEP (MX) (`https://www.plataformadigitalnacional.org/`)

- Onboarding e diligência reforçada de PEP nacionais.
- Reconsulta periódica quando um mandato começa, muda ou termina.
- Busca por nome quando o documento nacional ainda não está no cadastro.

---

## Referência da API

### Ponto de acesso

```http
GET https://api.verifik.co/v2/mx/politically-exposed-persons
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
| `documentNumber` | string | Condicional | CURP mexicano. De 3 a 40 caracteres. Obrigatório se `fullName` for omitido. Aliases: `id`, `dni`, `cedula`. Exemplo: `MX-PDN-PARC620624`. |
| `fullName` | string | Condicional | Nome legal completo, de 3 a 160 caracteres. Obrigatório se `documentNumber` for omitido. Alias: `name`. Exemplo: `CLAUDIA SHEINBAUM PARDO`. |
| `documentType` | string | Não | Tipo de documento, de 2 a 20 caracteres. O padrão é `CURP` e ele volta na resposta. |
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
  url: "https://api.verifik.co/v2/mx/politically-exposed-persons",
  params: {
    documentType: "CURP",
    documentNumber: "MX-PDN-PARC620624",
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

url = "https://api.verifik.co/v2/mx/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <seu_token>",
}
params = {
    "documentType": "CURP",
    "documentNumber": "MX-PDN-PARC620624",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/mx/politically-exposed-persons?documentType=CURP&documentNumber=MX-PDN-PARC620624&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <seu_token>"
```

---

### Resposta

#### 200 (correspondência PEP)

```json
{
  "data": {
    "country": "MX",
    "jurisdiction": "México",
    "documentType": "CURP",
    "documentNumber": "MX-PDN-PARC620624",
    "fullName": "CLAUDIA SHEINBAUM PARDO",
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
        "id": "sandbox-pep-mx-active",
        "fullName": "CLAUDIA SHEINBAUM PARDO",
        "aliases": [],
        "country": "MX",
        "countries": [
          "MX"
        ],
        "documentNumber": "MX-PDN-PARC620624",
        "birthDate": null,
        "position": "PRESIDENTA CONSTITUCIONAL DE LOS ESTADOS UNIDOS MEXICANOS",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE MÉXICO",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2024-10-01",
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
        "source": "Plataforma Digital Nacional (PDN) Sistema 1 / DeclaraNet / OpenSanctions PEP (MX)",
        "sourceUrl": "https://www.plataformadigitalnacional.org/"
      }
    ],
    "checkedSources": [
      "PDN_SISTEMA1_DECLARACIONES_MX",
      "DECLARANET_SABG_MX",
      "OPENSANCTIONS_PEP_MX"
    ],
    "regulation": {
      "framework": "Disposiciones de Carácter General LFPIORPI / Lista de Personas Políticamente Expuestas Nacionales (SHCP / UIF)",
      "lookbackYears": 5,
      "authority": "Unidad de Inteligencia Financiera (UIF - SHCP) / Secretaría Ejecutiva del Sistema Nacional Anticorrupción (SESNA)"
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
    "country": "MX",
    "jurisdiction": "México",
    "documentType": "CURP",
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
      "PDN_SISTEMA1_DECLARACIONES_MX",
      "DECLARANET_SABG_MX",
      "OPENSANCTIONS_PEP_MX"
    ],
    "regulation": {
      "framework": "Disposiciones de Carácter General LFPIORPI / Lista de Personas Políticamente Expuestas Nacionales (SHCP / UIF)",
      "lookbackYears": 5,
      "authority": "Unidad de Inteligencia Financiera (UIF - SHCP) / Secretaría Ejecutiva del Sistema Nacional Anticorrupción (SESNA)"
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
| `MX-PDN-PARC620624` | `CLAUDIA SHEINBAUM PARDO` | `true` | PEP ativa (`isPEP` true, categoria `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `CLAUDIA SHEINBAUM PARDO` | `true` | PEP ativa (o mesmo fixture do documento `10000001`) |
| `10000002` | `PEP FORMER MINISTER` | `true` | Ex-PEP (`isFormerPep` true) quando `includeFormer` é true |
| `10000002` | `PEP FORMER MINISTER` | `false` | Resultado limpo quando `includeFormer` é false |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | Não PEP (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (somente sonda de sandbox) |

---

### Observações

- Envie `documentNumber` ou `fullName`. Os aliases do documento são `id`, `dni` e `cedula`. O alias do nome é `name`. Se nenhum estiver presente, a API responde 409 `MissingParameter` com a mensagem `Either documentNumber or fullName must be provided.`
- `includeFormer` é true por padrão. Ex-mandatários dentro da janela de 5 anos voltam com `status` `FORMER_PEP`, `isFormerPep` true e `isPEP` true. `false` descarta essas linhas e deixa só papéis ativos.
- `documentType` assume `CURP` por padrão. `jurisdiction` na carga é o rótulo do registro `México`. `regulation.lookbackYears` é 5.
- Acerto ativo no sandbox: documento `MX-PDN-PARC620624` ou nome `CLAUDIA SHEINBAUM PARDO`, e também o documento `10000001`. Ex-PEP: documento `10000002` ou um nome que contenha `PEP FORMER`, `EX MINISTRO` ou `FORMER MINISTER`. Limpo: documento `55555555` com o nome `JUAN CARLOS CIUDADANO NO PEP`. Um documento que contenha `99999404`, ou um nome que contenha `NOTFOUND`, responde 404 no sandbox. Uma ausência em produção é HTTP 200 com `isPEP` false, não 404.
- Esta rota consulta apenas México (`MX`). Para uma busca transfronteiriça use [PEP global](/verifik-pt/background-check/world-politically-exposed-persons).
- `checkedSources` lista as chaves de registro consultadas para esta jurisdição. `regulation.framework` e `regulation.authority` identificam a base de PLD/FT devolvida com o resultado.
