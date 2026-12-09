# Télécharger un exemple de modèle

> Générer un fichier PDF binaire téléchargeable à partir d'un modèle Smart Report avec des données d'exemple ou du HTML personnalisé

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/download-template-sample/
Générez un fichier PDF binaire à partir d'un modèle Smart Report enregistré (`{id}`) et diffusez-le directement dans la réponse HTTP (`Content-Type: application/pdf`). Vous pouvez fournir `sampleData` dans le corps de la requête, l'omettre pour utiliser le `sampleData` enregistré sur le modèle, ou transmettre du `printHtml` pré-rendu.

Dans les pipelines headless et les suites de vérification CI, utilisez ce point de terminaison après avoir itéré avec [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) pour inspecter la vraie pagination Chromium ou PDFKit, les polices personnalisées, les filigranes, les en-têtes/pieds de page et les marges sur disque avant de passer le modèle en production sur des exécutions `SmartBatch`. Les corps de requête JSON sont pris en charge jusqu'à `64MB`.

### Point de terminaison

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et requiert votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                   |
| ------------- | ------------------------ |
| Content-Type  | `application/json`       |
| Accept        | `application/json`       |
| Authorization | `Bearer `   |

Remarque : en cas de réponse `200`, le serveur renvoie `Content-Type: application/pdf` avec `Content-Disposition: attachment; filename="SmartReport_TemplateSample_<id>.pdf"`. Les réponses d'erreur (`401`, `404`, `409`) sont renvoyées en JSON.

### Paramètres

| Nom  | Type   | Requis | Description                           |
| ---- | ------ | ------ | ------------------------------------- |
| `id` | string | Oui    | ObjectId du modèle Smart Report.      |

### Corps de la requête

Prend en charge les charges utiles JSON jusqu'à `64MB`. Tous les champs du corps sont facultatifs.

| Nom          | Type   | Requis | Description                                                                                                                   |
| ------------ | ------ | ------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `sampleData` | object | Non    | Données d'exemple (`inputData`, `results`, `batchName`, `rowIndex`). Utilise `template.sampleData` par défaut en cas d'omission. |
| `printHtml`  | string | Non    | Chaîne HTML pré-rendue facultative à convertir directement en PDF.                                                            |

### Requête

Comme une réponse réussie renvoie des octets PDF binaires bruts plutôt que du JSON, configurez votre client HTTP pour une sortie binaire (`responseType: "arraybuffer"` / `Buffer` en Node.js, octets bruts de réponse en PHP/Python/Go ou `-o sample.pdf` avec cURL).

#### Node.js

```javascript
const fs = require("fs");
const axios = require("axios");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await axios.post(
    `https://api.verifik.co/v2/smart-report-templates/${id}/download-sample`,
    {
      sampleData: {
        batchName: "Driver Onboarding Sample",
        rowIndex: 0,
        inputData: {
          documentType: "CC",
          documentNumber: "1020304050",
        },
        results: {
          identity: {
            fullName: "Mateo Rojas",
            status: "active",
          },
        },
      },
    },
    {
      responseType: "arraybuffer",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  const pdfBuffer = Buffer.from(res.data);
  fs.writeFileSync("sample.pdf", pdfBuffer);
  console.log(`Saved sample.pdf (${pdfBuffer.length} bytes)`);
}

run();
```

#### PHP

```php
<?php
$id = "67c1f94b2d8a1c0012a4b301";
$payload = [
    "sampleData" => [
        "batchName" => "Driver Onboarding Sample",
        "rowIndex" => 0,
        "inputData" => [
            "documentType" => "CC",
            "documentNumber" => "1020304050",
        ],
        "results" => [
            "identity" => [
                "fullName" => "Mateo Rojas",
                "status" => "active",
            ],
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id . "/download-sample");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$binary = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($status !== 200) {
    fwrite(STDERR, "Request failed ($status): $binary\n");
    exit(1);
}

file_put_contents("sample.pdf", $binary);
echo "Saved sample.pdf (" . strlen($binary) . " bytes)\n";
```

#### Python

```python
import os
import requests

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}/download-sample"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "sampleData": {
        "batchName": "Driver Onboarding Sample",
        "rowIndex": 0,
        "inputData": {
            "documentType": "CC",
            "documentNumber": "1020304050",
        },
        "results": {
            "identity": {
                "fullName": "Mateo Rojas",
                "status": "active",
            }
        },
    }
}

r = requests.post(url, json=payload, headers=headers)
r.raise_for_status()

with open("sample.pdf", "wb") as f:
    f.write(r.content)

print(f"Saved sample.pdf ({len(r.content)} bytes)")
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	id := "67c1f94b2d8a1c0012a4b301"
	body, _ := json.Marshal(map[string]interface{}{
		"sampleData": map[string]interface{}{
			"batchName": "Driver Onboarding Sample",
			"rowIndex":  0,
			"inputData": map[string]interface{}{
				"documentType":   "CC",
				"documentNumber": "1020304050",
			},
			"results": map[string]interface{}{
				"identity": map[string]interface{}{
					"fullName": "Mateo Rojas",
					"status":   "active",
				},
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/"+id+"/download-sample", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		errBytes, _ := io.ReadAll(resp.Body)
		panic(fmt.Sprintf("status %d: %s", resp.StatusCode, string(errBytes)))
	}

	outFile, err := os.Create("sample.pdf")
	if err != nil {
		panic(err)
	}
	defer outFile.Close()

	n, err := io.Copy(outFile, resp.Body)
	if err != nil {
		panic(err)
	}
	fmt.Printf("Saved sample.pdf (%d bytes)\n", n)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301/download-sample" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -f -o sample.pdf \
  -d '{
    "sampleData": {
      "batchName": "Driver Onboarding Sample",
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      },
      "results": {
        "identity": {
          "fullName": "Mateo Rojas",
          "status": "active"
        }
      }
    }
  }'
```

### Réponse

#### 200 (PDF binaire)

```text
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="SmartReport_TemplateSample_67c1f94b2d8a1c0012a4b301.pdf"

<binary PDF byte stream>
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

### Notes

- N'appelez pas `res.json()` sur une réponse `200` de ce point de terminaison ; lisez la réponse comme un tampon binaire (`arraybuffer` / `bytes` / `io.Copy`) et enregistrez-la sur disque ou dans un stockage objet.
- Si vous omettez `sampleData` et `printHtml` (par exemple en envoyant `{}`), le point de terminaison utilise le `sampleData` enregistré sur le modèle lui-même.
- Pour des vérifications rapides et itératives de mise en page sans génération complète du PDF, utilisez [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Envoyer un exemple de modèle](/verifik-fr/smart-reports/send-template-sample)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Récupérer un modèle de rapport](/verifik-fr/smart-reports/retrieve-a-report-template)
