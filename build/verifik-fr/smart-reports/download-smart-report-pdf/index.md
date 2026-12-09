# Télécharger le PDF d'un Smart Report

> Téléchargez le flux PDF binaire rendu pour une ligne d'un SmartReport.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/download-smart-report-pdf/
Téléchargez le fichier PDF rendu pour un `SmartReport` sous forme de flux binaire (`Content-Type: application/pdf`). Utilisez ce point de terminaison dès que votre backend, portail ou intégration a besoin des octets PDF bruts plutôt que de l'enveloppe JSON en base64 renvoyée par [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf).

Le paramètre de requête facultatif `rowIndex` sélectionne la ligne du `SmartBatch` lié à générer ou télécharger. Si `rowIndex` est omis, le point de terminaison se rabat sur `dataSnapshot.rowIndex` du `SmartReport`, puis sur `0`.

### Point de terminaison

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-reports/{id}/download` en utilisant votre propre en-tête par client `Authorization: Bearer `. L'exécution partagée x402 est bloquée avec `403 Forbidden`.

### En-têtes

| Nom             | Valeur                 | Description                                 |
| --------------- | ---------------------- | ------------------------------------------- |
| `Accept`        | `application/pdf`      | Flux de réponse PDF binaire.                |
| `Authorization` | `Bearer ` | JWT limité au client (`authUser.clientId`). |

### Paramètres

| Nom        | Emplacement | Type   | Requis  | Description |
| ---------- | ----------- | ------ | ------- | ----------- |
| `id`       | chemin      | string | **Oui** | ObjectId du `SmartReport`. |
| `rowIndex` | requête     | number | Non     | Index de ligne basé sur zéro à télécharger. Se rabat sur `dataSnapshot.rowIndex`, puis `0`. |

### Requête

Comme ce point de terminaison diffuse des octets PDF binaires bruts plutôt que du JSON, configurez votre client HTTP pour lire des tampons binaires au lieu d'analyser du JSON.

#### Node.js

```javascript
import fs from "fs";
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const response = await axios.get(`https://api.verifik.co/v2/smart-reports/${id}/download`, {
    params: { rowIndex: 0 },
    responseType: "arraybuffer",
    headers: {
      Accept: "application/pdf",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
  });

  fs.writeFileSync("report.pdf", Buffer.from(response.data));
  console.log(`Saved report.pdf (${response.data.byteLength} bytes)`);
};

run();
```

#### PHP

```php
<?php
$id = "6801a2b3c4d5e6f7a8b9c0d1";
$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id . "/download?rowIndex=0");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/pdf",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$pdfBytes = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode === 200) {
    file_put_contents("report.pdf", $pdfBytes);
    echo "Saved report.pdf (" . strlen($pdfBytes) . " bytes)\n";
} else {
    echo "Download failed ($httpCode): $pdfBytes\n";
}
```

#### Python

```python
import os
import requests

report_id = "6801a2b3c4d5e6f7a8b9c0d1"
url = f"https://api.verifik.co/v2/smart-reports/{report_id}/download"
headers = {
    "Accept": "application/pdf",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {"rowIndex": 0}

resp = requests.get(url, params=params, headers=headers)
resp.raise_for_status()

with open("report.pdf", "wb") as f:
    f.write(resp.content)

print(f"Saved report.pdf ({len(resp.content)} bytes)")
```

#### Go

```go
package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	id := "6801a2b3c4d5e6f7a8b9c0d1"
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-reports/"+id+"/download?rowIndex=0", nil)
	req.Header.Set("Accept", "application/pdf")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	pdfBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		panic(err)
	}

	if resp.StatusCode != http.StatusOK {
		fmt.Printf("Download failed (%d): %s\n", resp.StatusCode, string(pdfBytes))
		return
	}

	if err := os.WriteFile("report.pdf", pdfBytes, 0644); err != nil {
		panic(err)
	}
	fmt.Printf("Saved report.pdf (%d bytes)\n", len(pdfBytes))
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download?rowIndex=0" \
  -H "Accept: application/pdf" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -o report.pdf
```

### Réponse

#### 200 OK (PDF binaire)

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="Consulta_1.pdf"
Content-Length: 148320

%PDF-1.4
... (binary PDF stream) ...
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### En-têtes de réponse (`200 OK`)

| En-tête               | Valeur / Format                                            | Description |
| --------------------- | ---------------------------------------------------------- | ----------- |
| `Content-Type`        | `application/pdf`                                          | Type MIME PDF binaire. |
| `Content-Disposition` | `attachment; filename="Consulta_<rowIndex+1>.pdf"`         | Nom de fichier de pièce jointe utilisant une numérotation à partir de 1 (ex. `Consulta_1.pdf` pour `rowIndex: 0`). |
| `Content-Length`      | Taille entière en octets                                   | Taille exacte en octets du PDF diffusé. |

#### Codes d'erreur

| Statut | Code / Type d'erreur | Cause |
| ------ | -------------------- | ----- |
| `401` | `Unauthorized` | JWT manquant ou invalide. |
| `403` | `Forbidden` | Exécution partagée x402 tentée ; utilisez votre propre JWT par client. |
| `404` | `not_found` | L'ID du rapport n'existe pas ou appartient à un autre client. |
| `404` | `template_not_found` | Le modèle lié est introuvable. |
| `409` | `MissingParameter` | La validation Joi a échoué sur les paramètres de requête ou de chemin. |
| `409` | `row_not_found` | Le `rowIndex` résolu n'existe pas dans le lot. |
| `422` | `UnprocessableEntity` | Erreur de validation Mongoose. |

### Intégration Webhooks et MCP

- **Webhooks** : Le chemin `downloadUrl` (`/v2/smart-reports/{id}/download`) est renvoyé par [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report), [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report) et [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf), ainsi que dans les notifications de cycle de vie documentées dans [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks).
- **Équivalent MCP** : Les agents IA peuvent récupérer les téléchargements PDF de rapports à l'aide de l'outil MCP `smart_report_download_pdf`. Consultez [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf)
- [Récupérer le HTML d'un Smart Report](/verifik-fr/smart-reports/retrieve-smart-report-html)
