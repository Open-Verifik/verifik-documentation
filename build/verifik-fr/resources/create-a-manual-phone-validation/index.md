# Créer une Phone Validation manuelle

> Envoyez un OTP SMS ou WhatsApp autonome sans projet (Smart Tools / API)

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-manual-phone-validation/
### Endpoint

```
POST https://api.verifik.co/v2/phone-validations/manual
```

Crée une Phone Validation **autonome** et envoie un OTP par SMS ou WhatsApp. Aucun `project` ni `projectFlow` n'est requis. C'est le même endpoint utilisé par **Smart Tools → WhatsApp / SMS Messages**.

Après un envoi réussi, continuez avec [Valider une Phone Validation](/verifik-fr/resources/validate-a-phone-validation).

> **INFO: Facturation**
Les crédits sont vérifiés **avant** l'envoi du message, selon les tarifs SMS/WhatsApp par pays. Vous n'êtes facturé que lorsque l'OTP est effectivement délivré (`sent: true`).

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer {YOUR_ACCESS_TOKEN}` |

### Body parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `phone` | string | Yes | Numéro national uniquement (les espaces sont supprimés). N'incluez pas l'indicatif ici. |
| `countryCode` | string | Yes | Indicatif commençant par `+` (ex. `+57`). Envoyez-le toujours ; affichez-le à l'utilisateur avec le téléphone (ex. `+57 3001234567`). |
| `phoneGateway` | string | Yes | `sms` ou `whatsapp`. |
| `title` | string | No | Nom de l'entreprise / de l'expéditeur dans le modèle (1–15 caractères). Par défaut, le nom de votre client. Utilisé par WhatsApp `flow2` et le texte SMS. |
| `language` | string | No | Langue du modèle (`en`, `es`, …). Sélectionne `flow2_en` / `flow2_es` lorsque `whatsappTemplate` est `flow2`. |
| `whatsappTemplate` | string | No | WhatsApp uniquement. `authentication` (**défaut**) ou `flow2`. Ignoré pour SMS. |
| `force` | boolean | No | Lorsque `true`, contourne le délai de renvoi d'environ 2 minutes pour le même téléphone + passerelle. À utiliser pour une action explicite « Renvoyer ». |
| `ipAddress` | string | No | IP client optionnelle pour l'audit. |

### Modèles WhatsApp

| `whatsappTemplate` | Meta template | Notes |
| --- | --- | --- |
| `authentication` (default) | `authentication` | OTP dans le corps + paramètre d'URL du bouton. |
| `flow2` | `flow2_es` / `flow2_en` | En-tête/corps de marque (`title` comme section) + code + action ; la langue choisit la variante. |

```json
{
  "phone": "3001234567",
  "countryCode": "+57",
  "phoneGateway": "whatsapp",
  "title": "Company ABC",
  "language": "es",
  "whatsappTemplate": "flow2"
}
```

### Exemples de requête

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/phone-validations/manual" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "whatsapp",
    "title": "Company ABC",
    "language": "en"
  }'
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post(
  "https://api.verifik.co/v2/phone-validations/manual",
  {
    phone: "3001234567",
    countryCode: "+57",
    phoneGateway: "whatsapp",
    title: "Company ABC",
    language: "en",
  },
  {
    headers: {
      Authorization: "Bearer YOUR_ACCESS_TOKEN",
      "Content-Type": "application/json",
    },
  }
);

console.log(data);
```

#### Python

```python
import requests

response = requests.post(
    "https://api.verifik.co/v2/phone-validations/manual",
    headers={
        "Authorization": "Bearer YOUR_ACCESS_TOKEN",
        "Content-Type": "application/json",
    },
    json={
        "phone": "3001234567",
        "countryCode": "+57",
        "phoneGateway": "whatsapp",
        "title": "Company ABC",
        "language": "en",
    },
)

print(response.json())
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('POST', 'https://api.verifik.co/v2/phone-validations/manual', [
  'headers' => [
    'Authorization' => 'Bearer YOUR_ACCESS_TOKEN',
    'Content-Type' => 'application/json',
  ],
  'json' => [
    'phone' => '3001234567',
    'countryCode' => '+57',
    'phoneGateway' => 'whatsapp',
    'title' => 'Company ABC',
    'language' => 'en',
  ],
]);

echo $response->getBody();
```

### Réponse de succès

```json
{
  "data": {
    "_id": "66f0a1b2c3d4e5f678901234",
    "client": "66f0a1b2c3d4e5f678900000",
    "source": "manual",
    "type": "validation",
    "status": "sent",
    "countryCode": "+57",
    "phone": "3001234567",
    "phoneGateway": "whatsapp",
    "phoneData": {
      "title": "Company ABC"
    },
    "language": "en",
    "expiresAt": "2026-07-29T22:50:00.000Z",
    "sent": true,
    "new": true
  },
  "signature": "...",
  "id": "a1b2c"
}
```

### Durée de vie de l'OTP et renvoi

| Règle | Défaut | Notes |
| --- | --- | --- |
| TTL de l'OTP | **10 minutes** | Renvoyé comme `data.expiresAt` lors d'un envoi réussi. Après ce délai, la vérification renvoie `412` `phoneValidation_has_expired`. |
| Délai de renvoi | **~2 minutes** | Un second envoi pour le même client + téléphone + `phoneGateway` dans ~2 minutes renvoie `409` `otp_recently_sent` (aucun nouveau message). |
| Forcer le renvoi | `"force": true` | Contourne le délai de 2 minutes pour envoyer immédiatement un nouveau code (ex. « Renvoyer » dans l'UI). Chaque envoi/renvoi réussi réinitialise `expiresAt` à +10 minutes. |

> **TIP: Conseils UI**
Affichez la destination comme **`countryCode` + `phone` national** (ex. `+57 3001234567`). Basez un compte à rebours d'expiration sur `expiresAt`, et activez « Renvoyer » après le délai de 2 minutes (ou toujours avec `force: true`).

### Erreurs courantes

| Status | Message / code | When |
| --- | --- | --- |
| 403 | `insufficient_credits` | Le solde prépayé est inférieur au tarif pays pour SMS/WhatsApp. Rien n'est envoyé. |
| 409 | `otp_recently_sent` | Délai : un OTP a déjà été envoyé pour ce téléphone + passerelle dans ~2 minutes (et `force` n'était pas `true`). |
| 409 | `otp_not_sent` | L'envoi côté fournisseur a échoué (message non accepté). Distinct du délai de renvoi. |
| 409 | `MissingParameter` | Champs de corps requis manquants ou `countryCode` pas au format `+digits`. |
| 403 | Forbidden | Fonctionnalité de communication SMS/WhatsApp non disponible sur le compte. |

### Étape suivante

Vérifiez le code avec [`PUT /v2/phone-validations`](/verifik-fr/resources/validate-a-phone-validation).
