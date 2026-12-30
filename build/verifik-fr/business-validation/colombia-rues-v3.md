# 🇨🇴 Colombie — Consultation RUES entreprise (v3)

> Interrogez le registre RUES colombien par NIT et catégorie via GET /v3/co/rues.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/colombia-rues-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/rues`

GET avec paramètres de requête uniquement sur cette route. Pour l'extrait complet, utilisez GET /v3/co/rues-complete (mêmes paramètres).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit être NIT. |
| `documentNumber` | `string` | Yes | — | Chiffres du NIF (la ponctuation est supprimée côté serveur). Example: `800096561`. |
| `category` | `string` | Yes | — | Ligne RUES obligatoire. Une de RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "800096561",
  "category": "RM"
}
```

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

Verifik interroge le **RUES** (*Registro Único Empresarial y Social*) pour une entité juridique colombienne à partir du **`NIT`**, d'une **catégorie de registre**, et renvoie un **enregistrement de base normalisé** pour cette catégorie (registre du commerce, proponent RUP, tourisme, associations, etc.). Il s'agit de l'intégration **légère** **`/v3/co/rues`** ; utilisez **`/v3/co/rues-complete`** lorsque vous avez besoin du **dossier complet** (représentants, activités économiques, établissements, etc.).

## Quel endpoint utiliser ?

| | **`GET /v3/co/rues`** (cette API) | **`GET /v3/co/rues-complete`** |
| --- | --- | --- |
| **Objectif** | **Résumé** rapide par catégorie de registre | **Dossier** complet d'entreprise |
| **Champs typiques** | Champs principaux selon la catégorie (nom, NIT, statut, chambre, etc.) | Blocs complets du registre, y compris représentants et activités |
| **Paramètres** | `documentType` (**`NIT`**), `documentNumber`, `category` obligatoire | **Identiques** |
| **Tarification catalogue** | Plus basse (p. ex. **0,2** crédits / **0,3** SmartCheck) | Plus élevée (p. ex. **0,3** crédits / **0,4** SmartCheck) |

Consultez [RUES dossier complet (v3)](/verifik-fr/business-validation/rues-complete-v3) pour l'extrait complet.

## Ce que renvoie cette API

- Champs de **résumé** spécifiques à la catégorie (p. ex. pour **RM** : raison sociale, NIT avec DV, chambre, état de matrícula, type d'organisation — voir les réponses en direct)
- Données mappées via le schéma de réponse RUES utilisé dans l'intégration
- **Mise en cache** possible
- Une réponse Verifik **signée**

## Fonctionnalités

- Validation **NIT uniquement** au niveau de l'API
- Sélection de **catégorie** pour RM, PROP, tourisme (RNT), ESAL, etc.
- Intégration API RUES elastic **v3** (voir les commentaires du module pour le comportement par catégorie)

## Cas d'usage

- **KYB** et filtrage **fournisseurs**
- **Confirmation au registre** avant un tirage RUES Complete complet

### Remarques

- **`category`** est obligatoire. Valeurs : **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**.
- Cet endpoint renvoie un **résumé**, pas le dossier RUES complet. Pour les représentants, activités et établissements, utilisez **`GET /v3/co/rues-complete`** ([RUES Complete (v3)](/verifik-fr/business-validation/rues-complete-v3)).
- Certains codes de catégorie acceptés par la validation peuvent suivre un **chemin legacy** dans le module ; si les résultats semblent inattendus, confirmez la catégorie avec le support ou essayez **`RM`** / **`rues-complete`**.
- **`/v2/co/rues`** existe pour les intégrations plus anciennes ; préférez **v3** pour les nouveaux projets.
- La disponibilité RUES et le comportement captcha/limitation peuvent produire des erreurs **404** / **409** / **5xx** selon l'état en amont.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v3/co/rues
```

- Paramètres de requête : `documentType`, `documentNumber`, `category`
