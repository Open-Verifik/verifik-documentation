# L'objet Webhook

> L'objet Webhook représente les configurations de webhook destinées à recevoir des notifications de Verifik.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/the-webhook-object/
### Vue d'ensemble

L'objet Webhook représente la configuration permettant à Verifik d'envoyer des notifications d'événements vers votre backend.

### Attributs

#### `client`

**Type :** string (ID de référence)
**Obligatoire :** Oui

Référence au client associé au webhook. Champ obligatoire liant le webhook à un compte client spécifique.

#### `projectFlow`

**Type :** Tableau de string (ID de référence)
**Obligatoire :** Non

Liste des références d'objets `ProjectFlow`. Par défaut un tableau vide. Lier ou délier un ProjectFlow met à jour à la fois `projectFlow.integrations.webhook` et l'ancien champ `projectFlow.webhook`.

#### `batchConfigurations`

**Type :** Tableau de string (ID de référence)
**Obligatoire :** Non

Liste des références de configurations SmartBatch / SmartReports associées à ce webhook.

#### `events`

**Type :** Tableau de string
**Obligatoire :** Non

Liste facultative de types d'événements auxquels s'abonner. Un tableau vide `[]` (ou `["*"]`) s'abonne à tous les événements des ProjectFlows et produits liés. Prend en charge les noms exacts (ex. `onboarding_app_registration_completed`, `document_liveness_failed`) et les jokers de préfixe (ex. `onboarding_*`, `document_liveness_*`, `fleet_*`, `smart_batch_*`).

#### `signingSecretPreview`

**Type :** String | null
**Obligatoire :** Non (lecture seule)

Aperçu masqué du secret de signature HMAC-SHA256 actif du webhook (ex. `whsec_••••7e6f`). Le `signingSecret` complet n'est renvoyé **qu'une seule fois** lors de la création via `POST /v2/webhooks` ou de la rotation via `POST /v2/webhooks/:id/rotate-secret`, et est stocké chiffré au repos.

#### `timeoutMs`

**Type :** Number
**Obligatoire :** Non

Délai d'expiration HTTP par requête en millisecondes. Par défaut `10000` (plage autorisée `2000`–`15000`).

#### `statistics`

**Type :** Object
**Obligatoire :** Non

Stocke les données statistiques liées au webhook. Par défaut `{}`.

#### `isActive`

**Type :** Boolean
**Obligatoire :** Oui

Indique si le webhook est actif (`true` ou `false`).

#### `name`

**Type :** String
**Obligatoire :** Oui

Nom lisible du webhook permettant de l'identifier facilement.

#### `url`

**Type :** String
**Obligatoire :** Oui

URL HTTPS cible vers laquelle le webhook envoie les notifications.

#### `description`

**Type :** String
**Obligatoire :** Non

Brève description facultative précisant l'usage du webhook.

#### `notification`

**Type :** Object
**Obligatoire :** Non

Contient les paramètres de notification par e-mail du webhook. Sous-champs facultatifs :

* **email** - `String` - Facultatif - Adresse e-mail destinataire des alertes.
* **success** - `Boolean` - Facultatif - Envoyer des alertes en cas de succès. Par défaut `false`.
* **fail** - `Boolean` - Facultatif - Envoyer des alertes en cas d'échec. Par défaut `true`.

### Exemple d'objet

```json
{
  "_id": "66df272bf82f3bfab17dea9b",
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "batchConfigurations": [],
  "events": ["onboarding_*", "document_liveness_*"],
  "signingSecretPreview": "whsec_••••7e6f",
  "timeoutMs": 10000,
  "statistics": {},
  "isActive": true,
  "name": "KYC & Document Liveness Webhook",
  "url": "https://api.example.com/webhooks/verifik",
  "description": "Receives signed SmartEnroll and Document Liveness callbacks.",
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  }
}
```

### Fonctionnalités

- **Association client** : lie les webhooks à un compte client précis
- **Intégration ProjectFlow** : connecte un webhook à plusieurs flux de projet
- **Signature HMAC et filtrage** : secret `whsec_`, filtrage `events` et `timeoutMs` configurable
- **Paramètres de notification** : alertes par e-mail configurables en cas d'échec ou de succès
- **Suivi statistique** : surveillance des performances et de l'utilisation du webhook
