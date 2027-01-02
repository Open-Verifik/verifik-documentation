# 🇨🇴 Colombie — Détail d’un procès judiciaire

> Obtenez le détail, les parties et toutes les pages d’actuaciones d’une procédure Rama Judicial par idProceso ou radicado.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso/{processNumber}`

Ajoutez un idProceso de 7-10 chiffres ou un radicado de 20-25 chiffres comme dernier segment du chemin.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | idProceso de 7-10 chiffres, ou radicado de 20-25 chiffres. Chiffres uniquement. Example: `90010001`. |

### Example Path Parameters

```json
{
  "processNumber": "90010001"
}
```

### Sample Responses

#### 200 idProceso

Détail d’un idProceso de 7-10 chiffres.

```json
{
  "data": {
    "processNumber": "90010001",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 radicado

Un radicado peut correspondre à plusieurs juridictions. Les autres sont dans otherInstances.

```json
{
  "data": {
    "processNumber": "11001999900120260012300",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001",
    "otherInstances": [
      {
        "processNumber": "90010002",
        "idProceso": "90010002",
        "details": {
          "claseProceso": "Ejecutivo",
          "contenidoRadicacion": "DEMANDA",
          "despacho": "TRIBUNAL SUPERIOR DEMO",
          "esPrivado": true,
          "fechaConsulta": "2027-01-02T08:00:00.00",
          "fechaProceso": "2026-01-15T00:00:00",
          "idConexion": "180",
          "idRegProceso": "123456",
          "llaveProceso": "11001999900120260012300",
          "ponente": "JUZGADO CIVIL DEL CIRCUITO",
          "recurso": "Sin Tipo de Recurso",
          "subclaseProceso": "Sin Subclase de Proceso",
          "tipoProceso": "Declarativo",
          "ubicacion": "Despacho",
          "ultimaActualizacion": "2026-11-20T18:27:25.95"
        },
        "subjects": [],
        "actions": [],
        "totalActions": 0,
        "lastActionDate": null,
        "lastActionId": null
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

Aucun enregistrement trouvé.

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 paramètres

Paramètres manquants ou invalides.

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 source

Source indisponible.

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

Cet endpoint renvoie le dossier d’une procédure : métadonnées de juridiction, parties et liste complète des actuaciones. `processNumber` peut être l’`idProceso` des [procédures judiciaires](/verifik-fr/legal/colombian-legal-processes) ou de la [recherche par radicado](/verifik-fr/legal/colombia-judicial-radicado), ou le radicado lui-même. Si le radicado correspond à plusieurs juridictions, l’instance principale reste dans `details`, `subjects` et `actions`, et les autres juridictions sont dans `otherInstances`. Les dossiers privés sont renvoyés avec `esPrivado: true`.

Un appel réel coûte **$0.30** lorsque la recherche aboutit. Les échecs et les résultats introuvables ne sont pas facturés.

### Endpoint

```http
GET https://api.verifik.co/v2/co/rama/proceso/{processNumber}
```

La réponse inclut toutes les pages d’actuaciones collectées, plus `totalActions`, `lastActionDate` et `lastActionId`. Préférez `idProceso` pour les appels suivants.

### En-têtes

| Paramètre | Valeur | Description |
| --- | --- | --- |
| Accept | `application/json` | Format de la réponse. |
| Authorization | `Bearer <token>` | JWT du client. |

### Paramètres

| Paramètre | Type | Requis | Description | Exemple |
| --- | --- | --- | --- | --- |
| `processNumber` | string | Oui | Valeur de chemin : idProceso de 7-10 chiffres ou radicado de 20-25 chiffres. | `90010001` |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/proceso/90010001", {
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

url = "https://api.verifik.co/v2/co/rama/proceso/90010001"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/proceso/90010001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### Réponse

#### 200 idProceso

```json
{
  "data": {
    "processNumber": "90010001",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 radicado

```json
{
  "data": {
    "processNumber": "11001999900120260012300",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001",
    "otherInstances": [
      {
        "processNumber": "90010002",
        "idProceso": "90010002",
        "details": {
          "claseProceso": "Ejecutivo",
          "contenidoRadicacion": "DEMANDA",
          "despacho": "TRIBUNAL SUPERIOR DEMO",
          "esPrivado": true,
          "fechaConsulta": "2027-01-02T08:00:00.00",
          "fechaProceso": "2026-01-15T00:00:00",
          "idConexion": "180",
          "idRegProceso": "123456",
          "llaveProceso": "11001999900120260012300",
          "ponente": "JUZGADO CIVIL DEL CIRCUITO",
          "recurso": "Sin Tipo de Recurso",
          "subclaseProceso": "Sin Subclase de Proceso",
          "tipoProceso": "Declarativo",
          "ubicacion": "Despacho",
          "ultimaActualizacion": "2026-11-20T18:27:25.95"
        },
        "subjects": [],
        "actions": [],
        "totalActions": 0,
        "lastActionDate": null,
        "lastActionId": null
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 paramètres

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 source

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 délai

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 crédits

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## Sandbox

Un jeton sandbox renvoie l’exemple ci-dessous et ne déduit pas de crédits. La validation de la requête s’applique toujours.

| Scénario | Valeur de chemin | Résultat |
| --- | --- | --- |
| Exemple idProceso | `90010001` | 200 avec détail, parties et actuaciones |
| Exemple radicado | `11001999900120260012300` | 200 ; certains exemples incluent otherInstances |
| Identifiant invalide | `12ab` | 409 `MissingParameter` |

### Remarques

- `processNumber` est un segment de chemin, pas un paramètre de requête.
- Les longueurs acceptées sont 7-10 chiffres ou 20-25 chiffres.
- Un identifiant inconnu renvoie 404.
- Prix : $0.30 par recherche réelle réussie.
- Trouvez un `idProceso` avec les [procédures judiciaires](/verifik-fr/legal/colombian-legal-processes) ou la [recherche par radicado](/verifik-fr/legal/colombia-judicial-radicado).
