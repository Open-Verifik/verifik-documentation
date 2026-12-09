# 🇨🇴 Colombie — RUES dossier complet (v3)

> Dossier complet RUES (Colombie) par NIT et catégorie d'enregistrement. GET /v3/co/rues-complete.
> Canonical docs: https://docs.verifik.co/verifik-fr/business-validation/rues-complete-v3/

Cet endpoint renvoie un **dossier complet** depuis le registre **RUES** (*Registro Único Empresarial y Social*) pour un **NIT** et une **ligne de registre** (`category`). Pour un **résumé** plus léger, utilisez **`GET /v3/co/rues`** (documentation en anglais : [Colombia RUES (v3)](https://docs.verifik.co/business-validation/colombia-rues-v3)).

## Référence API

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

Même chemin sur l’application : `GET https://verifik.app/v3/co/rues-complete`

### En-têtes

| Nom | Valeur |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Paramètres

| Nom | Type | Requis | Description |
| --- | --- | --- | --- |
| `documentType` | string | Oui | Doit être **`NIT`**. |
| `documentNumber` | string | Oui | NIF ; les caractères non alphanumériques sont supprimés côté serveur. |
| `category` | string | Oui | Obligatoire. **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**. |

### Notes

- Seuls les paramètres ci-dessus sont acceptés. **`municipality`**, **`chamber`** et **`page`** ne font **pas** partie de **`GET /v3/co/rues-complete`**.
- Exemples de réponses détaillées : [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/rues-complete-v3) (EN).

### Requête

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/co/rues-complete", {
	params: {
		documentType: "NIT",
		documentNumber: "1121329661",
		category: "RM",
	},
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v3/co/rues-complete"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "1121329661", "category": "RM"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```
