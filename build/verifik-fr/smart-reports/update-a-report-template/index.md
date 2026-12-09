# Mettre à jour un modèle de rapport

> Mettez à jour les métadonnées, les sections, la configuration de thème ou les paramètres PDF d'un modèle Smart Report personnalisé.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/update-a-report-template/
Mettez à jour un modèle Smart Report personnalisé appartenant à votre compte client. Envoyez n'importe quel sous-ensemble de métadonnées modifiables, de `sections` de mise en page, de `reportTheme`, de `sampleData` ou d'options de rendu PDF ; les champs omis du payload conservent leurs valeurs existantes.

Dans les pipelines headless et IA, utilisez ce point de terminaison pour itérer sur les mises en page générées par [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout), actualiser les ressources de marque (`logo`, `primaryColor`, `customFonts`), mettre à jour les liaisons `SmartBatch` ou basculer `isActive`. Les modèles intégrés `"System"` sont en lecture seule et renvoient `403` (`system_template_readonly`) s'ils sont ciblés.

### Point de terminaison

```
PUT https://api.verifik.co/v2/smart-report-templates/{id}
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et exige votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                 |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Paramètres

| Nom  | Type   | Requis | Description                      |
| ---- | ------ | ------ | -------------------------------- |
| `id` | string | Oui    | ObjectId du modèle Smart Report. |

### Corps de la requête

Tous les champs du corps sont facultatifs lors de la mise à jour.

| Nom                   | Type             | Requis | Description                                                                                                                                      |
| --------------------- | ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`                | string           | Non    | Nom d'affichage mis à jour du modèle. Maximum `150` caractères.                                                                                  |
| `description`         | string           | Non    | Description mise à jour du modèle. Maximum `500` caractères.                                                                                     |
| `batchConfiguration`  | string           | Non    | ObjectId d'une configuration `SmartBatch` associée.                                                                                              |
| `country`             | string           | Non    | Identifiant ou libellé du pays. Maximum `60` caractères.                                                                                         |
| `category`            | string           | Non    | Domaine de vérification : `"citizen"`, `"company"` ou `"vehicle"`.                                                                               |
| `isActive`            | boolean          | Non    | Activer ou désactiver le modèle.                                                                                                                 |
| `logo`                | string           | Non    | URL du logo de marque ou URI de données base64.                                                                                                  |
| `primaryColor`        | string           | Non    | Couleur hexadécimale d'accentuation principale.                                                                                                  |
| `identityColor`       | string           | Non    | Couleur hexadécimale d'accentuation secondaire/d'identité.                                                                                       |
| `pageBackgroundColor` | string           | Non    | Couleur hexadécimale d'arrière-plan de page.                                                                                                     |
| `header`              | object           | Non    | Configuration personnalisée de mise en page et de contenu de l'en-tête.                                                                          |
| `footer`              | object           | Non    | Configuration personnalisée de mise en page et de contenu du pied de page.                                                                       |
| `legend`              | string           | Non    | Texte de légende en pied de page ou mention de conformité. Maximum `2000` caractères.                                                           |
| `legendPosition`      | string           | Non    | Alignement de la légende : `"left"`, `"center"` ou `"right"`.                                                                                    |
| `termsAndConditions`  | string           | Non    | Texte des conditions générales légales. Maximum `4000` caractères.                                                                               |
| `termsPosition`       | string           | Non    | Alignement des conditions : `"left"`, `"center"` ou `"right"`.                                                                                   |
| `sections`            | object[]         | Non    | Tableau d'objets `ReportSection` (`id`, `type`, `order`, `dataPath`, `label`, `staticContent`, `columns`, `columnsPerRow`, `keyOverrides`, `valueRules`, `chartKind`, `style`, `condition`, `frame`, etc.). |
| `pageSize`            | string           | Non    | Format de papier PDF : `"A4"`, `"Letter"` ou `"Legal"`.                                                                                          |
| `layoutVersion`       | integer          | Non    | Version du moteur de mise en page : `1` ou `2`.                                                                                                  |
| `orientation`         | string           | Non    | Orientation de la page : `"portrait"` ou `"landscape"`.                                                                                          |
| `margins`             | object           | Non    | Objet de marges `{ "top": 40, "right": 40, "bottom": 40, "left": 40 }`.                                                                          |
| `pdfEngine`           | string           | Non    | Moteur de rendu PDF : `"puppeteer"` ou `"pdfkit"`.                                                                                               |
| `showPageNumbers`     | boolean          | Non    | Afficher les numéros de page sur les PDF générés.                                                                                                |
| `pageNumberPosition`  | string           | Non    | Position du numéro de page : `"top-left"`, `"top-center"`, `"top-right"`, `"bottom-left"`, `"bottom-center"` ou `"bottom-right"`.                |
| `pageNumberDivider`   | boolean / string | Non    | Configuration du séparateur de numéro de page.                                                                                                   |
| `watermark`           | object           | Non    | Paramètres du calque de filigrane.                                                                                                               |
| `security`            | object           | Non    | Paramètres de protection PDF `{ "enabled": true, "password": "..." }`. Passer `"******"` ou omettre `password` conserve le mot de passe chiffré existant. |
| `signature`           | object           | Non    | Configuration du bloc de signature.                                                                                                              |
| `logoSettings`        | object           | Non    | Configuration de la taille et du placement du logo.                                                                                              |
| `sheetImages`         | object[]         | Non    | Ressources d'images intégrées au modèle. Maximum `12` éléments.                                                                                  |
| `customFonts`         | object[]         | Non    | Déclarations de polices personnalisées (Google Fonts, URL externe ou fichier téléversé). Maximum `6` éléments.                                   |
| `headerLogos`         | object[]         | Non    | Logos supplémentaires affichés dans l'en-tête. Maximum `16` éléments.                                                                            |
| `bodyTopPadding`      | number           | Non    | Espacement supérieur appliqué au corps du document, de `0` à `600`.                                                                              |
| `sampleData`          | object           | Non    | Payload de vérification d'exemple stocké avec le modèle pour les aperçus et téléchargements d'exemples.                                          |
| `endpointDesign`      | object           | Non    | Métadonnées de présentation spécifiques au point de terminaison.                                                                                 |
| `reportTheme`         | string / object  | Non    | ID de préréglage de thème (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) ou objet (`id`, `scoreScale`, `scoreEnabled`, `scoreProfile`, `locale`, `density`, `eyebrow`, `coverTitle`, `headlines`, `legalNote`, `showVerifiedBadge`, `showWeights`, `showDeductions`, `showFields`, `showHowItWorks`, `blocks`, `tokens`). |

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        name: "Colombia Driver Onboarding Report v2",
        primaryColor: "#0F766E",
        isActive: true,
        security: {
          enabled: true,
          password: "******",
        },
        reportTheme: {
          id: "light_cards",
          scoreEnabled: true,
          scoreProfile: "cabify_driver",
          scoreScale: "percent",
          density: "compact",
        },
      }),
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$id = "67c1f94b2d8a1c0012a4b301";
$payload = [
    "name" => "Colombia Driver Onboarding Report v2",
    "primaryColor" => "#0F766E",
    "isActive" => true,
    "security" => [
        "enabled" => true,
        "password" => "******",
    ],
    "reportTheme" => [
        "id" => "light_cards",
        "scoreEnabled" => true,
        "scoreProfile" => "cabify_driver",
        "scoreScale" => "percent",
        "density" => "compact",
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

echo curl_exec($ch);
curl_close($ch);
```

#### Python

```python
import os
import requests

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia Driver Onboarding Report v2",
    "primaryColor": "#0F766E",
    "isActive": True,
    "security": {
        "enabled": True,
        "password": "******",
    },
    "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": True,
        "scoreProfile": "cabify_driver",
        "scoreScale": "percent",
        "density": "compact",
    },
}

r = requests.put(url, json=payload, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	id := "67c1f94b2d8a1c0012a4b301"
	body, _ := json.Marshal(map[string]interface{}{
		"name":         "Colombia Driver Onboarding Report v2",
		"primaryColor": "#0F766E",
		"isActive":     true,
		"security": map[string]interface{}{
			"enabled":  true,
			"password": "******",
		},
		"reportTheme": map[string]interface{}{
			"id":           "light_cards",
			"scoreEnabled": true,
			"scoreProfile": "cabify_driver",
			"scoreScale":   "percent",
			"density":      "compact",
		},
	})

	req, _ := http.NewRequest("PUT", "https://api.verifik.co/v2/smart-report-templates/"+id, bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X PUT "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia Driver Onboarding Report v2",
    "primaryColor": "#0F766E",
    "isActive": true,
    "security": {
      "enabled": true,
      "password": "******"
    },
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "density": "compact"
    }
  }'
```

### Réponse

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "primaryColor": "#0F766E",
    "isActive": true,
    "security": {
      "enabled": true
    },
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "density": "compact"
    },
    "updatedAt": "2026-09-10T04:10:00.000Z"
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

### Notes

- Passer `security.password: "******"` ou omettre `security.password` conserve le mot de passe chiffré existant du modèle au lieu de l'écraser.
- Les modèles intégrés `"System"` ne peuvent pas être mis à jour (`403` `system_template_readonly`). Créez une copie personnalisée via [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) lorsque vous personnalisez un modèle de démarrage système.
- Enregistrez les assistants d'aperçu (`scoreScale`, `themeTokens`, `scoreSettings`) sous `reportTheme` (`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) lors de la sauvegarde des modifications.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Récupérer un modèle de rapport](/verifik-fr/smart-reports/retrieve-a-report-template)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Supprimer un modèle de rapport](/verifik-fr/smart-reports/delete-a-report-template)
