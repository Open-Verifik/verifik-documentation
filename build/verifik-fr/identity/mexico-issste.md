# Mexique — Affiliation à la sécurité sociale ISSSTE

> Vérifiez par CURP l'affiliation à la sécurité sociale du secteur public mexicain (ISSSTE) et les attestations officielles de non-affiliation, avec le statut professionnel, le folio officiel, l'UUID du certificat et le sceau numérique.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/mexico-issste/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/issste/affiliation`

Vérifiez par CURP l'affiliation à la sécurité sociale du secteur public mexicain (ISSSTE) et les attestations officielles de non-affiliation, avec le statut professionnel, le folio officiel, l'UUID du certificat et le sceau numérique.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | CURP mexicaine (18 caractères). Insensible à la casse. Example: `LOPE900501HDFGRN01`. |
| `documentType` | `string` | No | `CURP` | Type de document. Valeur autorisée : CURP. Values: `CURP`. |
| `includePdf` | `boolean` | No | `false` | Indique s'il faut renvoyer le certificat PDF officiel signé numériquement, encodé en Base64, dans certificate.pdfBase64. Example: `true`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP",
  "includePdf": true
}
```

### Sample Responses

#### 200 (Inactive / Non-affiliated)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "GARCIA",
    "dateOfBirth": "1990-05-01",
    "sex": "M",
    "gender": "MUJER",
    "affiliationStatus": "INACTIVO",
    "affiliationStatusDescription": "El ciudadano cuenta con registro previo en el ISSSTE pero se encuentra actualmente inactivo (sin relación laboral vigente en el sector público federal).",
    "certificate": {
      "institution": "Instituto de Seguridad y Servicios Sociales de los Trabajadores del Estado",
      "certificateType": "Constancia de acreditación de no afiliación",
      "folio": "082603377",
      "uuid": "1E031D08-A497-4A4B-B273-C8157CC8100C",
      "issuedAt": "29/10/2026 11:38:02 p. m.",
      "digitalSeal": "RCTlkw4xRsjDNzt0AO+/XXv6rWi2sAuzvNpALi7RCcIZ9qJOPOJRcAORXY/2VNtNcxYiE9IfL8KFHiKTYRQmqfQexN2hmQfUSaZVstY7W/2assOHy5L8DA1sK73Qd+ax51CZMbBnoxd8UGWe0r53koHTS2g0jkzf7yE+BQN58qg="
    }
  },
  "signature": {
    "dateTime": "October 30, 2026 11:30 AM",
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

#### 409 (Missing / Invalid Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

L'**API d'affiliation ISSSTE du Mexique** de Verifik permet aux organisations, aux employeurs et aux équipes de conformité de vérifier l'affiliation d'un citoyen à la sécurité sociale du secteur public et d'obtenir les attestations officielles de non-affiliation directement à partir d'une **CURP** de 18 caractères (*Clave Única de Registro de Población*) :

- **Vérification du statut professionnel** : détermine si la personne est actuellement active (*ACTIVO*), inactive avec un historique (*INACTIVO*) ou introuvable (*NO LOCALIZADO*) dans le registre fédéral de sécurité sociale du secteur public.
- **Informations numériques certifiées** : extrait les métadonnées officielles du certificat, dont le numéro de folio du code-barres, l'identifiant unique (UUID), l'horodatage d'émission et le sceau numérique cryptographique.
- **Document PDF officiel signé** : génère et télécharge, sur demande (`includePdf=true`), le certificat PDF officiel signé numériquement (*Constancia de Acreditación de No Afiliación*), encodé en Base64.
- **Validation démographique fédérale** : valide et renvoie le nom légal officiel du citoyen, décomposé en `firstName`, `paternalSurname`, `maternalSurname`, `dateOfBirth`, `sex` et `gender`.

---

## Que valide cette API ?

- **Statut d'affiliation (`affiliationStatus`)** : indique si la personne a une relation de travail active dans le secteur public avec le gouvernement mexicain (`ACTIVO`), a travaillé auparavant dans le secteur public fédéral mais est désormais inactive (`INACTIVO`), ou n'a jamais eu de cotisations enregistrées (`NO LOCALIZADO`).
- **Confirmation démographique** : vérifie l'identité du citoyen et renvoie des attributs démographiques normalisés : `firstName`, `lastName`, `paternalSurname`, `maternalSurname`, `dateOfBirth` (`YYYY-MM-DD`), `sex` et `gender`.
- **Vérification du certificat numérique (`certificate`)** : renvoie les informations du certificat officiel :
  - `folio` : le folio d'enregistrement unique imprimé à côté du code-barres (par exemple `082611565`).
  - `uuid` : l'UUID cryptographique officiel qui permet de suivre l'enregistrement de certification.
  - `issuedAt` : la date et l'heure précises de génération du certificat.
  - `digitalSeal` : l'empreinte cryptographique officielle encodée en base64 qui garantit une validité juridique infalsifiable.
  - `pdfBase64` : (facultatif) le certificat PDF officiel complet signé numériquement.
- **Signature cryptographique Verifik** : chaque réponse est signée par Verifik pour certifier son origine et l'intégrité de son horodatage.

---

## Référence de l'API

### Remarques

- Le prix de départ de cet endpoint est de **`0.50` crédits**.
- Les requêtes qui renvoient 404 (enregistrement introuvable) ou 409 (erreurs de validation) ne déduisent pas de crédits.
- Pour obtenir le fichier PDF complet signé numériquement, ajoutez le paramètre de requête `includePdf=true`.

---

## Sandbox et tests

Lors des tests dans l'**environnement sandbox** (`mode: sandbox`), aucun crédit n'est déduit et des données fictives déterministes sont renvoyées :

| Profil / cas de test | Numéro du document | Résultat attendu | Description |
| --- | --- | --- | --- |
| **Profil inactif standard** | `LOPE900501HDFGRN01` | `200 OK` | Personne de test valide `MARIA ELENA LOPEZ GARCIA`, statut `INACTIVO`, folio certifié `082603377`. |
| **Avec certificat PDF en Base64** | `LOPE900501HDFGRN01` (`includePdf=true`) | `200 OK` | Inclut le certificat PDF officiel signé dans `certificate.pdfBase64`. |
| **Profil de test 2** | `PERJ900502HDFRRD02` | `200 OK` | Personne de test valide `JOSE ANTONIO PEREZ RODRIGUEZ`. |
| **Profil de test 3** | `MARF900503HDFRNF03` | `200 OK` | Personne de test valide `CARLA ISABEL MARTINEZ FERNANDEZ`. |
| **Enregistrement introuvable (404)** | `LOPE900404HDFNTF01` | `404 Not Found` | Simule une CURP introuvable ou inexistante. |
| **Format de CURP non valide (409)** | `INVALID123` | `409 Conflict` | Renvoie `MissingParameter` ou `InvalidDocumentFormat`. |

---

## Cas d'usage courants

- **Intégration des employés et conformité avant embauche** : vérifiez que les candidats rejoignant une entreprise privée n'occupent pas de poste actif dans le secteur public et ne sont pas en conflit d'intérêts.
- **Inscriptions scolaires et universitaires** : simplifiez l'inscription des étudiants et des enseignants en obtenant automatiquement la preuve officielle de non-affiliation exigée pour les aides de santé et les bourses.
- **Audit juridique et de sécurité sociale** : constituez des pistes d'audit vérifiables, avec sceau numérique et numéros de folio du code-barres, pour les vérifications d'antécédents professionnels.

---

## Endpoints associés

- [🇲🇽 Mexique — CURP](/verifik-fr/identity/mexico) : validation démographique complète par CURP.
- [🇲🇽 Mexique — RFC et conformité fiscale](/verifik-fr/identity/mexico-rfc) : validation bidirectionnelle du RFC et de la conformité aux articles 69 / 69-B du SAT.
- [🇲🇽 Mexique — Licence professionnelle](/verifik-fr/identity/mexico-cedula-profesional) : consultez les diplômes universitaires et licences professionnelles officiels.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/mx/issste/affiliation
```

- Paramètres de requête : `documentNumber`, `documentType`, `includePdf`
