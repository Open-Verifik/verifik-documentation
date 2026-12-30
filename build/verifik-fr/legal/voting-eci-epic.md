# Inde — Informations de vote et bureau EPIC (Voter ID)

> Récupérez les détails d'assemblée, de section et de bureau de vote pour un EPIC (Voter ID) indien via l'API Verifik et des sources orientées ECI.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/voting-eci-epic/

### Endpoint

**GET** `https://api.verifik.co/v2/in/epic/votacion`

Envoyez une requête GET avec l'EPIC dans le paramètre documentNumber. La réponse est axée sur les données de lieu de vote (pas le profil de nom seul renvoyé par GET /v2/in/epic).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit être EPIC. |
| `documentNumber` | `string` | Yes | — | EPIC / Voter ID. Doit faire exactement 10 caractères (alphanumérique). Example: `IHM2796746`. |

### Example Query

```json
{
  "documentType": "EPIC",
  "documentNumber": "IHM2796746"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "IHM2796746",
    "sectionNo": 1,
    "partNumber": "142",
    "partName": "Prafullakanan Deshapriya Bidyamandir (Balak)",
    "partNameLocal": "প্রফুল্লকানন দেশপ্রিয় বিদ্যামন্দির (বালক)",
    "partSerialNumber": 124,
    "assemblyName": "Rajarhat  Gopalpur",
    "assemblyNameLocal": "রাজারহাট গোপালপুর",
    "acNumber": 117,
    "districtName": "NORTH 24 PARGANAS",
    "districtNameLocal": "উত্তর 24 পরগণা",
    "stateName": "West Bengal",
    "stateNameLocal": "पश्चिम बंगाल",
    "parliamentName": "Dum dum",
    "parliamentNameLocal": null,
    "parliamentNo": "16",
    "buildingName": "Prafullakanan Deshapriya Bidyamandir (Balak)",
    "buildingNameLocal": "প্রফুল্লকানন দেশপ্রিয় বিদ্যামন্দির (বালক)",
    "buildingAddress": "Krishnapur",
    "buildingAddressLocal": "কৃষ্ণপুর",
    "roomDetails": "- ROOM-2"
  },
  "signature": {
    "dateTime": "March 25, 2026 10:54 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "0JXEN"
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
  "message": "missing documentNumber\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Cet endpoint indique **où l'électeur est assigné pour voter** : assemblée, district, section (part), nom du bâtiment et champs de localisation associés — à partir d'un **EPIC de 10 caractères** valide (*Elector's Photo Identity Card*). Il complète l'[API de recherche de nom](/verifik-fr/legal/epic-eci) lorsque vous avez besoin du **contexte du bureau de vote** pour la logistique, le support ou la conformité.

## Que valide cette API ?

L'API renvoie des données électorales de **localisation et d'affectation** pour un EPIC donné, par exemple :

- **Circonscription et section** : identifiants d'assemblée (AC), numéro et nom de section, numéro de série le cas échéant.
- **Géographie** : district, État et association parlementaire lorsque la source les expose.
- **Bureau de vote** : nom du bâtiment, adresse, et détails de salle ou de booth renvoyés pour l'EPIC.
- **Correspondance EPIC** : la requête doit utiliser un EPIC **valide de 10 caractères** dans `documentNumber`.

## Référence de l'API

### Remarques

- `documentNumber` doit faire **exactement 10 caractères** ; une longueur ou un format invalide peut renvoyer `409`.
- La présence des champs peut varier selon l'État et la disponibilité des données ECI ; `null` peut apparaître pour les chaînes optionnelles.
- Pour le **nom de l'électeur et du parent** uniquement, utilisez [**GET /v2/in/epic**](/verifik-fr/legal/epic-eci).

---

## Cas d'usage courants

- **Guichets d'aide aux électeurs** : orienter les citoyens vers le bon bureau, AC et bâtiment pour un EPIC.
- **Logistique et opérations terrain** : pré-valider l'affectation avant un déploiement ou un support en personne.
- **Flux réglementaires et d'audit** où vous devez montrer à quelle géographie électorale un EPIC correspond au moment de la requête.

## Sources officielles et fiabilité

Verifik normalise les données électorales orientées ECI pour un contrat d'API unique. Les résultats dépendent du registre officiel au moment de la consultation ; gérez toujours le `404` pour les EPIC invalides ou non renvoyés par la source actuelle.

## Avantages clés

- **TLS de bout en bout** et une forme JSON cohérente avec une `signature` Verifik en cas de succès.
- **Complète la recherche de nom** : associez-le à `/v2/in/epic` pour des contrôles EPIC de type KYC lorsque nom et lieu sont requis.

## Conformité et sécurité

Protégez les jetons `Authorization` et **ne journalisez jamais** les valeurs EPIC brutes dans des analytics publics. Conservez les données électorales selon votre politique et le droit local. Verifik applique la sécurité du transport et une surveillance au niveau de la plateforme.

## À propos de Verifik

Verifik unifie l'accès aux services mondiaux d'identité, de véhicules et de registres derrière un même modèle de sécurité, afin que vous puissiez ajouter les contrôles électoraux indiens à vos endpoints Verifik existants.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/in/epic/votacion
```

- Paramètres de requête : `documentType`, `documentNumber`
