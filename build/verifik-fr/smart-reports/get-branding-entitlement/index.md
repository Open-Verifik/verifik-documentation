# Consulter le droit de marque blanche

> Vérifiez si le compte authentifié inclut la marque blanche SmartReport ou s'il paie le supplément par rapport
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/get-branding-entitlement/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/branding-entitlement`

Contrôle gratuit, en lecture seule, qui indique si le masquage de la marque Verifik sur les rapports Verifik Default (system_dossier) est inclus dans votre forfait ou facturé par rapport réel.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": {
    "included": false,
    "addonUsd": 1,
    "baseAddonUsd": 1,
    "isSandbox": false
  }
}
```

#### 401

```json
{
  "message": "Unauthorized"
}
```

## Champs de la réponse

| Champ | Type | Description |
| --- | --- | --- |
| `data.included` | `boolean` | `true` lorsque votre forfait actif inclut la marque blanche (`$0.00 / report`). |
| `data.addonUsd` | `number` | Supplément réel par rapport, en USD, lorsque `systemBranding.hideVerifikBranding` vaut `true` (`0` si inclus ou en Sandbox). |
| `data.baseAddonUsd` | `number` | Prix standard du supplément marque blanche PAYG / Starter (`1.00` USD par rapport). |
| `data.isSandbox` | `boolean` | `true` lorsque l'appel est fait en mode Sandbox (les aperçus en marque blanche et les PDF d'exemple coûtent toujours `$0.00`). |

## Règles de facturation

- **Gratuit et en lecture seule :** appeler cet endpoint ne débite jamais de crédits.
- **Forfaits inclus :** les comptes avec un supplément `whiteLabel` actif (`smartBasic`, `smartPlus`, `smartBusiness`, `smartEnterprise` et leurs équivalents annuels) peuvent définir `hideVerifikBranding: true` pour **`$0.00 / report`**.
- **Comptes Starter / PAYG :** garder la marque Verifik est gratuit (`$0.00`). Activer `systemBranding.hideVerifikBranding: true` débite **`+$1.00 USD / report` une seule fois**, lors de la première génération de PDF, du premier téléchargement, envoi par e-mail ou lien signé réel (`whiteLabelChargedAt`). Les téléchargements et envois suivants du même rapport ne sont pas facturés de nouveau.
- **Aperçu et Sandbox :** toujours **`$0.00`**, même avec `hideVerifikBranding: true`.
