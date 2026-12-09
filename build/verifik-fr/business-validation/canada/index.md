# Vérification d'entreprise au Canada

> Validez les entreprises canadiennes par nom et province (API KYB Verifik).
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/canada/

L'API de vérification d'entreprise de Verifik vous permet d'authentifier les sociétés canadiennes à partir des données officielles du gouvernement. Elle est conçue pour fluidifier vos processus KYB (Know Your Business), prévenir la fraude et vous assurer de respecter sans effort toutes les exigences réglementaires.

Nous avons construit cette intégration pour les entreprises qui ont besoin d'un moyen rapide, sécurisé et automatisé de confirmer la légitimité de sociétés, partenaires ou fournisseurs.

## Que valide cette API ?

Notre API se connecte directement aux registres officiels pour valider :

-   **Nom et numéro d'entreprise** : prend en charge la recherche au registre canadien des sociétés par nom et par province.
-   **Informations sur l'entreprise** : retourne le nom, le numéro d'entreprise, le type, le statut, les données d'enregistrement et l'adresse.
-   **Correspondance d'entreprise** : confirme que les informations correspondent au registre des sociétés.

En vérifiant ces éléments, vous pouvez avoir la certitude que la société avec laquelle vous traitez est légitime et dûment enregistrée, ce qui réduit considérablement les risques de fraude et garantit votre conformité.

## Référence de l'API

### Endpoint

```
GET https://api.verifik.co/v2/ca/company
```

Interroge les **registres provinciaux des entreprises** au Canada avec **`business`** (nom de l’entreprise) et **`province`** (code à deux lettres). Les champs renvoyés incluent généralement le numéro d’entreprise, le statut, les identifiants de registre et l’adresse. Utile pour le **KYB**, la **due diligence fournisseurs** et la **conformité**.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom        | Type   | Requis  | Description                       |
| ---------- | ------ | ------- | --------------------------------- |
| `business` | string | **Oui** | Nom de la société.                |
| `province` | string | **Oui** | Code de province canadienne.      |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ca/company", {
  params: { business: "BAI HENG PACKAGING SUPPLIES INC", province: "ON" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/ca/company");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "business" => "BAI HENG PACKAGING SUPPLIES INC",
    "province" => "ON"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v2/ca/company?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ca/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"business": "BAI HENG PACKAGING SUPPLIES INC", "province": "ON"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    url := "https://api.verifik.co/v2/ca/company?business=BAI%20HENG%20PACKAGING%20SUPPLIES%20INC&province=ON"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Authorization", "Bearer "+getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### Réponse (Response)

#### 200

```json
{
    "data": {
        "business": "BAI HENG PACKAGING SUPPLIES INC",
        "businessNumber": "783439201",
        "businessType": "ONTARIO BUSINESS CORP.",
        "compayName": "BAI HENG PACKAGING SUPPLIES INC.",
        "province": "ON",
        "regOfficeCity": "Richmond Hill",
        "regOfficeProvince": "Ontario",
        "registryId": "2859292",
        "status": "Active",
        "statusDate": "2021-08-10"
    },
    "signature": {
        "dateTime": "October 10, 2025 4:19 PM",
        "message": "Certified by Verifik.co"
    },
    "id": "1J9CJ"
}
```

#### 404

```json
{
    "code": "NotFound",
    "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
    "code": "InternalServerError",
    "message": "Server error."
}
```

### Notes

- Contactez le support pour la liste complète des champs disponibles dans le jeu de données.

---

## Cas d'usage courants

-   **Onboarding B2B** : vérifiez instantanément les sociétés lors de l'inscription d'un partenaire ou d'un fournisseur.
-   **Services financiers** : authentifiez les entreprises avant l'ouverture d'un compte ou le traitement de transactions.
-   **Conformité et diligence raisonnable** : validez les informations d'entreprise dans le cadre de vos flux KYC/KYB.
-   **E-commerce et places de marché** : confirmez la légitimité d'une société avant de l'autoriser à vendre sur votre plateforme.

## Sources officielles et fiabilité

Nous nous connectons directement aux sources officielles du gouvernement canadien afin de vous garantir des informations vérifiées et à jour.
Chaque requête est traitée dans le strict respect des normes de sécurité et de réglementation.

## Avantages clés

-   **Conformité automatisée** : simplifiez vos contrôles KYB pour prévenir la fraude sans ajouter de friction à vos partenaires.
-   **Résultats instantanés** : traitez les vérifications en quelques secondes, idéal pour l'onboarding en temps réel.
-   **Données fiables** : appuyez-vous sur des données issues directement des registres officiels.
-   **Intégration facile** : connectez-vous aisément via notre API REST ou utilisez nos SDK compatibles.

## Conformité et sécurité

Nous accordons la priorité à la sécurité de vos données. Verifik utilise un chiffrement avancé (HTTPS / TLS 1.3) et des normes strictes de gestion de la confidentialité pour garantir la confidentialité.
Notre service est surveillé 24h/24 et 7j/7 et offre des contrôles d'accès basés sur les rôles pour sécuriser l'accès de votre équipe.

## À propos de Verifik

Verifik est une plateforme leader pour la vérification d'identité, la conformité et la prévention de la fraude en Amérique latine et au-delà.
Nos API automatisent les processus KYC, KYB, AML et de validation biométrique, en connectant les entreprises à des sources de données officielles en Colombie, au Mexique, au Pérou, au Chili, en Uruguay, en Argentine, au Brésil, au Canada et au-delà.
