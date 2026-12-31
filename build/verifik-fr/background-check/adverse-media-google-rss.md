# Recherche de presse négative et d'actualités défavorables

> Recherche en temps réel de médias défavorables et d'actualités négatives pour la conformité AML/CFT, en croisant les personnes et entités avec les flux d'actualités sur la criminalité financière et la corruption.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/adverse-media-google-rss/

### Endpoint

**GET** `https://api.verifik.co/v2/co/media/adverse`

*Route de recherche d'actualités mondiale et multirégionale :* GET https://api.verifik.co/v2/media/google-rss

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet de la personne ou raison sociale enregistrée. Requis si documentNumber est omis. Example: `PEDRO PABLO RAMIREZ GOMEZ`. |
| `documentNumber` | `string` | Conditional | — | Identifiant national (CC, NIT, CE). S'il est fourni, l'API retrouve automatiquement le nom officiel dans les registres nationaux avant la recherche. |
| `documentType` | `string` | No | — | Type de document : CC (par défaut), NIT, CE, PAS. |
| `country` | `string` | No | — | Filtre de juridiction régionale : co (Colombie, par défaut), mx (Mexique), us (États-Unis) ou global. |
| `lang` | `string` | No | — | Langue de la recherche dans les médias : es (espagnol, par défaut) ou en (anglais). |
| `limit` | `number` | No | `20` | Nombre maximal d'articles renvoyés (par défaut : 20, maximum : 50). |

### Example Query

```json
{
  "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
  "country": "co",
  "lang": "es"
}
```

### Sample Responses

#### 200 (Adverse Media Detected - High Risk)

```json
{
  "data": {
    "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
    "hasAdverseMedia": true,
    "riskScore": 85,
    "riskLevel": "HIGH",
    "totalArticles": 2,
    "matchedKeywords": [
      "captura",
      "fiscalia",
      "lavado de activos",
      "extincion de dominio"
    ],
    "articles": [
      {
        "title": "Fiscalía ocupó bienes por presunto lavado de activos en Bogotá",
        "url": "https://www.eltiempo.com/justicia/investigacion-lavado-activos-bogota-2025",
        "sourceName": "El Tiempo",
        "publishedAt": "2025-08-14T14:32:00.000Z",
        "snippet": "En operativo conjunto con la Policía Judicial, fue ordenada la captura de presuntos implicados vinculados a operaciones comerciales irregulares...",
        "matchedKeywords": [
          "fiscalia",
          "captura",
          "lavado de activos"
        ],
        "severity": "HIGH"
      },
      {
        "title": "Medida cautelar sobre activos societarios en investigación financiera",
        "url": "https://www.elespectador.com/judicial/medida-cautelar-sociedades-2025",
        "sourceName": "El Espectador",
        "publishedAt": "2025-06-20T09:15:00.000Z",
        "snippet": "Sociedades vinculadas entraron a proceso de extinción de dominio por solicitud de autoridades judiciales...",
        "matchedKeywords": [
          "extincion de dominio"
        ],
        "severity": "MEDIUM"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Adverse Media)

```json
{
  "data": {
    "fullName": "MARIA FERNANDA ROJAS",
    "hasAdverseMedia": false,
    "riskScore": 0,
    "riskLevel": "LOW",
    "totalArticles": 0,
    "matchedKeywords": [],
    "articles": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Query Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

Selon les recommandations du **Groupe d'action financière (FATF / GAFI)** et la réglementation relative à la lutte contre le blanchiment de capitaux et le financement du terrorisme (AML/CFT), la recherche de médias défavorables est essentielle pour détecter des activités illicites avant que des condamnations formelles ou des inculpations n'apparaissent dans les registres publics.

L'API Médias défavorables de Verifik effectue des recherches en temps réel dans les articles de presse indexés, les communiqués des autorités et les enquêtes journalistiques via les flux RSS de Google News, en associant les noms recherchés à des typologies juridiques et criminelles ciblées. L'API extrait le sentiment, filtre les faux positifs, déduplique les titres et calcule un **score de risque AML (0–100)** standardisé.

---

## Typologies d'infractions ciblées

Le moteur enrichit automatiquement les recherches avec des mots-clés de taxonomie criminelle localisés en plusieurs langues :

- **Criminalité financière et d'entreprise :** fraude (*estafa*), détournement de fonds (*peculado*), corruption (*soborno*), évasion fiscale (*evasión fiscal*), pyramides de Ponzi (*captación ilegal*).
- **AML / CFT :** blanchiment d'argent (*lavado de activos*), financement du terrorisme (*financiación del terrorismo*), sociétés écrans (*empresas de fachada*).
- **Corruption publique :** ententes sur appels d'offres (*cartelización*), trafic d'influence (*tráfico de influencias*), enrichissement illicite (*enriquecimiento ilícito*).
- **Crime organisé et affaires pénales :** trafic de drogue (*narcotráfico*), extorsion (*extorsión*), confiscation d'avoirs (*extinción de dominio*), mandats d'arrêt (*orden de captura*).

---

## Référence de l'API

### Cas d'usage

- **Vigilance renforcée (EDD) :** complétez les contrôles habituels sur listes de surveillance pour les clients à haut risque, les PEP et les contreparties d'entreprise.
- **Intégration de commerçants et de dirigeants :** protégez la réputation de votre marque en repérant les controverses avant tout partenariat ou recrutement officiel.
- **Surveillance AML continue :** analysez périodiquement votre base de fournisseurs pour repérer les signes avant-coureurs d'enquêtes réglementaires ou pénales.

---

## Tests en sandbox

Testez des profils de risque déterministes en mode sandbox :

| Requête d'entrée | Pays | Résultat attendu |
| :--- | :--- | :--- |
| `PEDRO PABLO RAMIREZ GOMEZ` / `75086330` | `co` | Profil à risque AML élevé (`hasAdverseMedia: true`, `riskScore: 85`, `riskLevel: "HIGH"`). |
| `MARIA FERNANDA ROJAS` / `12345678` | `co` | Dossier sans signalement (`hasAdverseMedia: false`, `riskScore: 0`, `riskLevel: "LOW"`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/media/adverse
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`, `country`, `lang`, `limit`
