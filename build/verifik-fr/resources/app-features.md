# Catalogue des App Features de Smart-Agent

> Guide complet du catalogue App Features de Verifik : définitions des endpoints, dépendances dynamiques des paramètres, tarifs et modes d'exécution.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-features/

> **INFO: Moteur du catalogue**
Les App Features sont les briques élémentaires de la plateforme Verifik. Chaque endpoint de vérification (identité, contrôle d'antécédents, registres de véhicules, vérification d'entreprises et biométrie) est enregistré en tant qu'**App Feature**, qui régit la validation des entrées, la tarification et l'affichage dynamique de l'interface dans **Smart-Agent** à l'adresse [ai.verifik.co/postman](https://ai.verifik.co/postman).

Dans l'écosystème Verifik, une **App Feature** définit le contrat et le comportement d'exécution d'un service de vérification donné. Plutôt que de coder en dur les règles de validation, les formulaires ou les définitions de paramètres dans les applications clientes, Verifik expose le catalogue par programmation.

Les clients, les intégrations et la plateforme web Smart-Agent récupèrent dynamiquement les App Features pour afficher les champs de formulaire, valider les payloads avant l'envoi, calculer le coût en crédits et acheminer les requêtes vers les bons endpoints.

---

## Structure du schéma AppFeature

Chaque enregistrement App Feature contient des métadonnées structurelles riches qui déterminent son cycle de vie, son pipeline d'exécution et son schéma d'entrée :

```json
{
  "_id": "64e3f190bc1e92001a123456",
  "code": "co_citizen",
  "name": "Colombia - Citizen Identity Validation",
  "nameES": "Colombia - Validación de Cédula de Ciudadanía",
  "description": "Validates official identification credentials against national civil registries.",
  "descriptionES": "Valida documentos de identidad oficiales contra registros civiles nacionales.",
  "country": "CO",
  "baseCategory": "identity",
  "group": "smartCheck",
  "url": "v2/colombia/citizen",
  "price": 0.15,
  "smartCheckPrice": 0.15,
  "feeType": "fixed",
  "dependencies": [
    {
      "name": "documentType",
      "label": "Document Type",
      "labelES": "Tipo de Documento",
      "type": "string",
      "required": true,
      "enum": ["CC", "TI", "CE"],
      "default": "CC"
    },
    {
      "name": "documentNumber",
      "label": "Document Number",
      "labelES": "Número de Documento",
      "type": "string",
      "required": true,
      "regex": "^[0-9]{6,12}$",
      "placeholder": "e.g. 1234567890"
    }
  ]
}
```

### Champs principaux du schéma

| Champ | Type | Description |
|---|---|---|
| `code` | `string` | Identifiant alphanumérique unique de la fonctionnalité (par exemple, `co_citizen`, `world_api_dea`, `mx_curp`). |
| `name` / `nameES` | `string` | Titre lisible en anglais et en espagnol, affiché dans les catalogues et tableaux de bord. |
| `description` / `descriptionES` | `string` | Description complète du périmètre de vérification et des résultats attendus. |
| `country` | `string` | Code pays ISO 3166-1 alpha-2 (par exemple, `CO`, `US`, `MX`, `BR`, `CL`) ou `ALL` pour les listes de surveillance internationales. |
| `baseCategory` | `string` | Taxonomie des domaines : `identity`, `background-check`, `vehicle`, `business`, `financial`, `biometrics`. |
| `group` | `string` | Mode d'exécution : `apiRequest` (endpoint REST direct), `smartCheck` (service avec interface interactive), `biometrics`. |
| `url` | `string` | Chemin relatif de l'endpoint d'exécution de l'API REST correspondant. |
| `price` / `smartCheckPrice` | `number` | Crédits consommés par consultation réussie. |
| `feeType` | `string` | Modèle de tarification (`fixed`, `hybrid`, `tiered`). |
| `dependencies` | `Array` | Définitions structurées des paramètres, utilisées pour générer les formulaires et valider les entrées. |

---

## Le système de dépendances

Le tableau `dependencies` permet aux clients de créer des interfaces dynamiques à validation automatique, sans écrire de code spécifique à chaque endpoint.

### Propriétés de l'objet de dépendance
- `name` : clé exacte du paramètre transmis dans le corps de la requête ou la chaîne de requête.
- `label` et `labelES` : libellés localisés pour l'affichage des champs de saisie.
- `type` : type de données (`string`, `number`, `boolean`, `date`, `file`, `select`).
- `required` : booléen indiquant si le champ est obligatoire.
- `enum` : liste des valeurs scalaires acceptées pour les listes déroulantes et sélections.
- `regex` : expression régulière pour la validation côté client et côté serveur.
- `requiredWhen` : règles de logique conditionnelle (par exemple, le champ $Y$ n'est obligatoire que si le champ $X$ vaut `"CE"`).
- `placeholder` : exemple de valeur affiché à l'utilisateur.

---

## Génération dynamique de l'interface dans Smart-Agent

Smart-Agent ([ai.verifik.co/chat](https://ai.verifik.co/chat)) utilise le catalogue App Features pour proposer des parcours de vérification sans code :

1. **Exploration du catalogue** : les utilisateurs parcourent les services par pays, catégorie et tarif.
2. **Création du formulaire** : lorsqu'un service est sélectionné, l'interface Smart-Agent construit dynamiquement les champs à partir du tableau `dependencies`, avec les validations regex et listes déroulantes appropriées.
3. **Génération de CSV SmartBatch** : le schéma `dependencies` définit automatiquement les colonnes d'en-tête attendues et les contraintes de validation lors de la préparation des modèles CSV en masse.

---

## Interroger le catalogue App Features via l'API

Vous pouvez explorer par programmation les fonctionnalités disponibles, les tarifs et les paramètres requis grâce à nos endpoints publics et authentifiés.

### 1. Lister toutes les fonctionnalités publiques
Récupérez le catalogue complet des fonctionnalités de vérification actives :

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features?country=CO&category=identity" \
  -H "Accept: application/json"
```

#### Node.js

```javascript
const axios = require('axios');

async function fetchCatalog() {
  try {
    const response = await axios.get('https://api.verifik.co/v2/public/app-features', {
      params: { country: 'CO', category: 'identity' }
    });
    console.log(`Found ${response.data.data.length} services:`);
    response.data.data.forEach(feature => {
      console.log(`- [${feature.code}] ${feature.name} (${feature.url})`);
    });
  } catch (error) {
    console.error('Error fetching catalog:', error.message);
  }
}

fetchCatalog();
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/public/app-features"
params = {"country": "CO", "category": "identity"}

response = requests.get(url, params=params)
data = response.json()

for feature in data.get("data", []):
    print(f"- [{feature.get('code')}] {feature.get('name')} -> {feature.get('url')}")
```

### 2. Inspecter une App Feature précise
Récupérez les dépendances exactes d'un code de service donné :

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/co_citizen" \
  -H "Accept: application/json"
```

### 3. Lister les fonctionnalités souscrites par votre organisation
Récupérez la liste des fonctionnalités activées pour votre jeton d'API, y compris les tarifs en crédits négociés :

```bash
curl -X GET "https://api.verifik.co/v2/app-features/my-list" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 4. Lister les pays pris en charge
Récupérez la liste de tous les pays actuellement pris en charge dans le catalogue :

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/countries" \
  -H "Accept: application/json"
```

---

## Appeler un endpoint à partir des métadonnées de la fonctionnalité

Une fois qu'une application a examiné la définition de l'App Feature, elle peut exécuter le service dynamiquement :

```javascript
const axios = require('axios');

async function executeDynamicFeature(featureCode, inputValues, userJwt) {
  // 1. Get feature metadata
  const metaRes = await axios.get(`https://api.verifik.co/v2/public/app-features/${featureCode}`);
  const feature = metaRes.data.data;

  // 2. Validate required dependencies
  for (const dep of feature.dependencies) {
    if (dep.required && !inputValues[dep.name]) {
      throw new Error(`Missing mandatory parameter: ${dep.name}`);
    }
  }

  // 3. Dispatch execution to target URL
  const executionRes = await axios.post(
    `https://api.verifik.co/${feature.url}`,
    inputValues,
    {
      headers: {
        'Authorization': `Bearer ${userJwt}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return executionRes.data;
}
```

---

## Bonnes pratiques

1. **Mettez en cache les réponses du catalogue** : les définitions des App Features changent rarement. Conservez les réponses en mémoire ou dans Redis pendant 1 heure maximum pour optimiser les performances.
2. **Exploitez les contraintes regex** : utilisez `dep.regex` dans les formulaires côté client pour donner un retour immédiat à la saisie, avant d'envoyer les requêtes à l'API.
3. **Tenez compte du coût en crédits** : consultez `price` ou `smartCheckPrice` pour informer les utilisateurs finaux de la consommation de crédits avant confirmation.
