# Mexique — RFC et conformité fiscale (`CURP ↔ RFC`)

> Obtenez et validez le RFC officiel du SAT mexicain (Registro Federal de Contribuyentes), l'homoclave, la résolution inverse de la CURP et le contrôle de conformité aux articles 69 / 69-B du SAT avec l'API KYC et KYB de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/mexico-rfc/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/rfc`

Obtenez et validez le RFC officiel du SAT mexicain (Registro Federal de Contribuyentes), l'homoclave, la résolution inverse de la CURP et le contrôle de conformité aux articles 69 / 69-B du SAT. Également disponible via l'alias GET /v2/mx/sat/rfc.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | CURP mexicaine (18 caractères) ou RFC (12 caractères pour une *Persona Moral*, 13 caractères pour une *Persona Física*). Insensible à la casse. Example: `LOPE900501HDFGRN01` or `LOPE9005011A8`. |
| `documentType` | `string` | No | `Auto-detected` | Type de document : CURP ou RFC. Déduit automatiquement de la longueur de documentNumber s'il est omis. Example: `CURP` / `RFC`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP"
}
```

### Sample Responses

#### 200 (Persona Física — Clean)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "rfc": "LOPE9005011A8",
    "homoclave": "1A8",
    "personType": "FISICA",
    "checkDigitValid": true,
    "firstName": "ANA",
    "lastName": "LOPEZ RUIZ",
    "fullName": "ANA LOPEZ RUIZ",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "RUIZ",
    "dateOfBirth": "1990-05-01",
    "gender": "FEMENINO",
    "sex": "M",
    "state": "CIUDAD DE MEXICO",
    "stateCode": "DF",
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": false,
      "in69B": false,
      "status69B": null,
      "inArt69": false,
      "categoriesArt69": [],
      "records": []
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (RFC Lookup — Flagged in Art. 69 / 69-B)

```json
{
  "data": {
    "documentType": "RFC",
    "documentNumber": "AAA080808HL8",
    "curp": null,
    "rfc": "AAA080808HL8",
    "homoclave": "HL8",
    "personType": "MORAL",
    "checkDigitValid": true,
    "firstName": null,
    "lastName": null,
    "fullName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
    "paternalSurname": null,
    "maternalSurname": null,
    "dateOfBirth": null,
    "incorporationDate": "2008-08-08",
    "gender": null,
    "sex": null,
    "state": null,
    "stateCode": null,
    "country": "Mexico",
    "nationality": "Mexican",
    "satCompliance": {
      "isFlagged": true,
      "in69B": true,
      "status69B": "Definitivo",
      "inArt69": false,
      "categoriesArt69": [],
      "records": [
        {
          "listType": "69B",
          "taxpayerName": "AAA Y ASOCIADOS DISTRIBUIDORA, S.A. DE C.V.",
          "personType": "MORAL",
          "situation": "Definitivo",
          "presumptionSatNotice": "500-05-2016-39369 de fecha 01 de diciembre de 2016",
          "presumptionSatDate": "03/01/2017",
          "presumptionDofDate": "09/01/2017",
          "definitiveSatNotice": "500-05-2017-16236 de fecha 22 de mayo de 2017",
          "definitiveSatDate": "22/06/2017",
          "definitiveDofDate": "10/07/2017"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "October 29, 2026 2:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Invalid Format)

```json
{
  "code": "InvalidRfc",
  "message": "Invalid RFC format. Must be a valid 12-character (Persona Moral) or 13-character (Persona Física) Mexican RFC."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "\"documentNumber\" is required"
}
```

L'**API RFC du Mexique** de Verifik permet la résolution bidirectionnelle et la vérification de conformité fiscale entre une **CURP** mexicaine (*Clave Única de Registro de Población*) et un **RFC** officiel (*Registro Federal de Contribuyentes*) :

- **Résolution directe (`CURP → RFC`)** : transmettez une CURP de 18 caractères pour obtenir le nom complet validé du citoyen, son profil démographique, son RFC de 13 caractères, son homoclave de 3 caractères et son statut de conformité fiscale.
- **Résolution inverse (`RFC → CURP`) et recherche d'entité** : transmettez un **RFC de Persona Física** de 13 caractères ou un **RFC de Persona Moral** de 12 caractères pour valider sa structure officielle et son chiffre de contrôle, retrouver la CURP de 18 caractères et la fiche démographique complète du citoyen (pour les particuliers), ou obtenir le profil de l'entité enregistrée et sa situation fiscale.
- **Contrôle officiel de conformité fiscale (articles 69 et 69-B)** : chaque recherche contrôle automatiquement le RFC dans les registres officiels de conformité fiscale (y compris les listes d'opérations simulées de l'article 69-B et les listes de créances fiscales fermes, exigibles, de contribuables non localisés, condamnés et de créances annulées de l'article 69).

---

## Que valide cette API ?

- **`CURP ↔ RFC` bidirectionnel et homoclave** : obtient le RFC actif de 13 caractères et l'homoclave de 3 caractères à partir d'une CURP, ou retrouve la `curp` de 18 caractères et l'identité démographique à partir d'un RFC de 13 caractères.
- **Vérification de la structure et du chiffre de contrôle modulo 11** : valide les RFC de 12 caractères (*Persona Moral*) et de 13 caractères (*Persona Física*) selon l'algorithme officiel modulo 11 de l'annexe III (`checkDigitValid`, `personType`).
- **Confirmation des données démographiques et du nom** : renvoie le nom légal enregistré, décomposé en `firstName`, `paternalSurname`, `maternalSurname`, `dateOfBirth` (ou `incorporationDate` pour les personnes morales), `gender` et `state`.
- **Conformité fiscale et contrôle des listes noires (`satCompliance`)** : contrôle le RFC dans les registres officiels de l'article 69-B (*Presuntos*, *Definitivos*, *Desvirtuados*, *Sentencia Favorable*) et de l'article 69 (*Créditos Firmes*, *Exigibles*, *No Localizados*, *Sentencias*, *Cancelados*).
- **Signature cryptographique** : inclut une signature cryptographique Verifik horodatée qui certifie l'origine et l'intégrité.

---

## Champs de la réponse

| Champ | Type | Description |
| --- | --- | --- |
| `documentType` | string | Type de document saisi, demandé ou détecté automatiquement (`"CURP"` ou `"RFC"`). |
| `documentNumber` | string | Identifiant saisi normalisé en majuscules (`CURP` ou `RFC`). |
| `curp` | string \| null | CURP de 18 caractères du citoyen (présente pour les *Personas Físicas*, aussi bien lors d'une recherche par CURP que lors d'une résolution inverse à partir d'un RFC de 13 caractères). |
| `rfc` | string | RFC mexicain complet de 12 caractères (*Persona Moral*) ou de 13 caractères (*Persona Física*). |
| `homoclave` | string | Homoclave officielle du SAT à 3 caractères (2 caractères d'homonymie + 1 chiffre de contrôle). |
| `personType` | string | `"FISICA"` (RFC de particulier à 13 caractères) ou `"MORAL"` (RFC d'entreprise à 12 caractères). |
| `checkDigitValid` | boolean | Indique si le dernier caractère correspond au chiffre de contrôle officiel modulo 11 de l'annexe III du SAT. |
| `firstName` | string \| null | Prénom(s) des *Personas Físicas*. |
| `paternalSurname` | string \| null | Premier nom de famille (*apellido paterno*) des *Personas Físicas*. |
| `maternalSurname` | string \| null | Second nom de famille (*apellido materno*) des *Personas Físicas*. |
| `fullName` | string | Nom légal complet (*Persona Física*) ou raison sociale (*Razón Social* pour une *Persona Moral*). |
| `dateOfBirth` | string \| null | Date de naissance au format `YYYY-MM-DD` (*Personas Físicas*). |
| `incorporationDate` | string \| null | Date de constitution au format `YYYY-MM-DD` (*Personas Morales*, lors d'une recherche par RFC de 12 caractères). |
| `state` / `stateCode` | string \| null | Nom de l'entité fédérative mexicaine et code RENAPO à 2 lettres. |
| `satCompliance` | object | Synthèse officielle de conformité fiscale du SAT, articles 69 et 69-B (`isFlagged`, `in69B`, `status69B`, `inArt69`, `categoriesArt69`, `records`). |

---

## Tarifs

| Code de l'endpoint | URL de l'endpoint | Prix par requête réussie |
| --- | --- | --- |
| `mexico_api_rfc_lookup` | `GET /v2/mx/rfc` | **$0.30 USD** |

*Remarque : comme pour les autres endpoints d'identité mexicains (`/v2/mx/curp`, `/v2/mx/cedula-profesional`), les requêtes en échec (404 ou 409, par exemple) ne consomment pas de crédits.*

---

## Sandbox et tests

Lors des tests dans l'**environnement sandbox** (`mode: sandbox`), aucun crédit réel n'est déduit et des données fictives déterministes sont renvoyées :

- **Profil CURP réussi** : utilisez `documentNumber=LOPE900501HDFGRN01&documentType=CURP`. Renvoie la personne de test `ANA LOPEZ RUIZ` avec le RFC `LOPE9005011A8`, `homoclave: "1A8"` et un `satCompliance` sans signalement.
- **Profil RFC réussi** : utilisez `documentNumber=LOPE9005011A8&documentType=RFC` (ou tout RFC valide de 12/13 caractères). Renvoie des champs d'identité et `satCompliance` déterministes.
- **Déclencheur 404** : utilisez `documentNumber=LOPE900404HDFNTF01` (CURP) ou `documentNumber=LOPE900404NTF` (RFC). Renvoie HTTP 404 `Record not found.`.

---

## Cas d'usage courants

- **KYC et enregistrement fiscal bidirectionnels** : collectez à la fois la CURP et le RFC officiel du SAT, que l'utilisateur fournisse sa CURP ou son RFC.
- **Contrôle KYB des fournisseurs (article 69-B, EFOS)** : contrôlez automatiquement les fournisseurs et contreparties dans les listes officielles de l'article 69-B du SAT (*Empresas que Facturan Operaciones Simuladas*) et de débiteurs fiscaux de l'article 69 avant d'émettre des paiements ou de déduire des factures CFDI.
- **Conformité de la facturation CFDI et fintech** : validez que le RFC de 12 ou 13 caractères d'un client a un chiffre de contrôle valide et correspond à son nom légal avant d'émettre des factures électroniques.
- **Validation de la paie et RH** : vérifiez que les nouveaux employés disposent d'un RFC actif et de données démographiques cohérentes.

---

## Endpoints associés

- [🇲🇽 Mexique — CURP](/verifik-fr/identity/mexico) : validation démographique complète par CURP.
- [🇲🇽 Mexique — Licence professionnelle](/verifik-fr/identity/mexico-cedula-profesional) : consultez les diplômes universitaires et licences professionnelles officiels.
- [🇲🇽 Mexique — Validation INE](/verifik-fr/identity/mexico-ine) : validez les cartes d'électeur mexicaines officielles.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/mx/rfc
```

- Paramètres de requête : `documentNumber`, `documentType`
