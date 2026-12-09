# Vérification d'identité en Équateur

> Validez l'identité de personnes en Équateur avec l'API KYC de Verifik. Connectez-vous aux sources officielles et vérifiez les données personnelles en quelques secondes.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/ecuador/

L'API de vérification d'identité de Verifik vous permet d'authentifier les citoyens équatoriens à partir de données gouvernementales officielles. Elle est conçue pour fluidifier vos processus KYC (Know Your Customer), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la véritable identité de leurs utilisateurs, employés ou clients.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom complet et numéro CCEC** : prend en charge la *Cédula de Ciudadanía Ecuatoriana* (CCEC).
-   **Correspondance d'identité** : confirme que le nom fourni correspond au numéro CCEC.

En vérifiant ces éléments, vous pouvez avoir la certitude que la personne avec qui vous traitez existe et possède un document valide, ce qui réduit considérablement les risques d'usurpation d'identité et de fraude.

## Référence API

### Point d'accès

```
GET https://api.verifik.co/v2/ec/cedula
```

Vérifiez un citoyen équatorien avec **`documentType`** `CCEC` et **`documentNumber`**. Renvoie les champs d'identité des registres officiels pour le **KYC** et la **conformité**.

### En-têtes

| Nom | Valeur |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `documentType` | string | Oui | Type de document. Valeur autorisée : `CCEC`. |
| `documentNumber` | string | Oui | Numéro de document sans espaces ni points. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ec/cedula", {
  params: { documentType: "CCEC", documentNumber: "0102260098" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ec/cedula"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CCEC", "documentNumber": "0102260098"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

#### 200

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "123456789",
    "firstName": "Luis",
    "lastName": "Vega",
    "fullName": "Luis Vega"
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "EC001"
}
```

#### 400

```json
{
  "message": "Invalid document number",
  "code": "INVALID_DOCUMENT"
}
```

### Notes

- Fournissez le numéro de document sans espaces ni points.

---

## Cas d'usage courants

-   **Fintech et banque** : vérifiez les identités instantanément lors de l'ouverture de comptes ou de demandes de prêt.
-   **E-commerce et livraison** : authentifiez utilisateurs et livreurs avant qu'ils deviennent actifs sur votre plateforme.
-   **RH et recrutement** : validez les documents des candidats dans votre processus d'embauche.
-   **Assurance et santé** : confirmez les identités avant d'émettre des polices ou des prestations médicales.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources gouvernementales officielles équatoriennes pour vous garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et réglementaires.

## Avantages clés

-   **Conformité automatisée** : fluidifiez vos contrôles KYC pour prévenir la fraude sans friction pour vos utilisateurs.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'onboarding numérique en temps réel.
-   **Données fiables** : comptez sur des données issues directement des registres officiels.
-   **Intégration facile** : connectez-vous via notre API REST ou nos SDK compatibles.

## Conformité et sécurité

Nous priorisons la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS/TLS 1.3) et des normes strictes de gestion de la confidentialité.
Notre service est surveillé 24 h/24 pour la disponibilité et propose des contrôles d'accès basés sur les rôles.

## À propos de Verifik

Verifik est une plateforme leader de vérification d'identité, conformité et prévention de la fraude en Amérique latine.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, connectant les entreprises aux sources de données officielles en Colombie, Mexique, Pérou, Chili, Uruguay, Argentine, Brésil, Équateur et au-delà.
