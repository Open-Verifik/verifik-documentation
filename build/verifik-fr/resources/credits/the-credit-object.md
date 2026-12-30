# L'objet Credit

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/credits/the-credit-object/
### Présentation

L'objet Credit représente les transactions et les soldes de crédits de votre compte Verifik. Il permet de suivre les achats de crédits, leur utilisation et les opérations administratives.

### Attributs

#### `amount`
Type : Number
Requis : non

Nombre de crédits (par défaut : 0).

#### `status`
Type : String
Requis : non

Statut de la transaction de crédits. Valeurs possibles :

* `approved` - Transaction de crédits approuvée
* `pending` - Transaction de crédits en attente
* `failed` - Échec de la transaction de crédits
* `postPaid` - Transaction de crédits postpayée

Default: null.

#### `category`
Type : String
Requis : non

Catégorie du crédit. Valeurs possibles :

* `purchase` - Transaction d'achat de crédits
* `usage` - Transaction de consommation de crédits

Default: usage.

#### `client`
Type : string (identifiant de référence)
Requis : non

Référence au modèle Client, qui relie les crédits à un compte client précis. Par défaut : null.

#### `superAdmin`
Type : string (identifiant de référence)
Requis : non

Référence au modèle SuperAdmin pour la supervision administrative. Par défaut : null.

#### `description`
Type : String
Requis : non

Description de la transaction de crédits.

#### `transactionId`
Type : String
Requis : non

Identifiant unique de la transaction de crédits.

#### `paymentMethod`
Type : String
Requis : non

Moyen de paiement utilisé pour l'achat de crédits (par ex. "credit_card", "bank_transfer").

#### `currency`
Type : String
Requis : non

Code de devise de la transaction (par ex. "USD", "EUR").

#### `exchangeRate`
Type : Number
Requis : non

Taux de change appliqué à la transaction.

#### `createdAt`
Type : Date
Requis : oui

Horodatage de création de l'enregistrement de crédits.

#### `updatedAt`
Type : Date
Requis : oui

Horodatage de la dernière mise à jour de l'enregistrement de crédits.

### Exemple d'objet
```json
{
  "_id": "credit_123456789",
  "amount": 1000,
  "status": "approved",
  "category": "purchase",
  "client": "client_123456789",
  "superAdmin": "admin_123456789",
  "description": "Credit purchase for API usage",
  "transactionId": "txn_123456789",
  "paymentMethod": "credit_card",
  "currency": "USD",
  "exchangeRate": 1.0,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
