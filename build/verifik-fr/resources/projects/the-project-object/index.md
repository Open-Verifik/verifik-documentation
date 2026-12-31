# L'objet Project

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/projects/the-project-object/
### Présentation

L'objet Project représente les projets de votre compte Verifik. Un projet rassemble toutes les informations relatives à l'entreprise ou à l'entité qui utilisera les services d'authentification et de validation de Verifik, afin que votre marque soit représentée correctement lorsque vous utilisez ces services.

### Attributs

#### `name`
**Type :** String
**Requis :** Oui

Nom du projet.

#### `allowedCountries`
**Type :** tableau de String
**Requis :** Oui

Pays où l'inscription est autorisée (liste blanche géographique). Utilisez des noms de pays précis (par exemple `"Colombia"`, `"United States"`) ou `"All"` pour autoriser tous les pays. Cela ne configure **pas** automatiquement les types de documents acceptés : ils se définissent par pays à l'étape Documents du flux de projet.

#### `contactEmail`
**Type :** String
**Requis :** Oui

Adresse e-mail principale du propriétaire du projet.

#### `privacyUrl`
**Type :** String
**Requis :** Oui

Lien vers votre politique de confidentialité.

#### `termsAndConditionsUrl`
**Type :** String
**Requis :** Oui

Lien vers vos conditions générales.

#### `client`
**Type :** string (identifiant de référence)
**Requis :** Oui

Référence au client propriétaire du projet.

#### `status`
**Type :** String
**Requis :** Non

Statut du projet. Valeurs possibles :
* `active` - Le projet est actif
* `inactive` - Le projet est inactif
* `pending` - Le projet est en attente d'approbation

#### `branding`
**Type :** Object
**Requis :** Non

Informations de marque du projet :
* `logo` - URL du logo du projet
* `primaryColor` - Couleur principale de la marque
* `secondaryColor` - Couleur secondaire de la marque
* `customDomain` - Domaine personnalisé du projet

#### `settings`
**Type :** Object
**Requis :** Non

Paramètres propres au projet (ancien objet imbriqué présent dans certains exemples de la documentation) :
* `timezone` - Fuseau horaire du projet
* `webhookUrl` - URL de webhook par défaut pour les notifications

#### `defaultLanguage`
**Type :** String
**Requis :** Non

Langue par défaut de l'interface et des e-mails OTP pour SmartEnroll / SmartAccess lorsque la requête omet `language` et que l'utilisateur n'a pas enregistré d'autre préférence dans le navigateur. Valeurs courantes : `en`, `es`, `br`, `fr`, `ja`, `kr`, `cn`. Par défaut : `"en"`. L'utilisateur peut toujours changer la langue avec le sélecteur du parcours ; le SDK envoie alors ce `language` dans les requêtes OTP.

#### `createdAt`
**Type :** Date
**Requis :** Oui

Date et heure de création du projet.

#### `updatedAt`
**Type :** Date
**Requis :** Oui

Date et heure de la dernière mise à jour du projet.

### Pays autorisés

Utilisez `"All"` pour autoriser l'inscription depuis tous les pays. Les pays souvent utilisés sont :

| Pays | Pays | Pays |
|---------|---------|---------|
| "Argentina" | "Germany" | "Portugal" |
| "Australia" | "Guatemala" | "Puerto Rico" |
| "Austria" | "Honduras" | "Russia" |
| "Belgium" | "Ireland" | "Spain" |
| "Brazil" | "Italy" | "Sweden" |
| "Canada" | "Mexico" | "Switzerland" |
| "Chile" | "Netherlands" | "Trinidad and Tobago" |
| "Colombia" | "Nicaragua" | "United Kingdom" |
| "Costa Rica" | "Norway" | "United States" |
| "Ecuador" | "Panama" | "Uruguay" |
| "El Salvador" | "Paraguay" | "Venezuela" |
| "France" | "Peru" | "Vietnam" |
| "Yemen" | "Uzbekistan" | |

### Exemple d'objet

```json
{
  "_id": "project_123456789",
  "name": "Example Project",
  "allowedCountries": ["Colombia", "United States"],
  "defaultLanguage": "en",
  "contactEmail": "test@verifik.co",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "client": "client_123456789",
  "status": "active",
  "branding": {
    "logo": "https://example.com/logo.png",
    "primaryColor": "#007bff",
    "secondaryColor": "#6c757d",
    "customDomain": "auth.example.com"
  },
  "settings": {
    "timezone": "UTC",
    "webhookUrl": "https://example.com/webhook"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
