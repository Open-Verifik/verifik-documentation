# Panama — Licence d'ingénierie et d'architecture (JTIA)

> Vérifiez une licence d'ingénierie, d'architecture ou de technicien à la JTIA par cédula, licence ou nom.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/panama-jtia-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/professional/jtia`

Une correspondance contient la cédula normalisée, le nom, la licence et le statut.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <votretoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | Cédula panaméenne, aussi comme cedula. L'API la normalise (par exemple 8-224-2444). |
| `licenseNumber` | `string` | Conditional | — | Idoneidad ou licence. Alias : idoneidad. Example: `JTIA-100`. |
| `fullName` | `string` | Conditional | — | Nom, 3 à 160 caractères. Il suffit seul. Example: `ANA RUIZ`. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "licenseNumber": "JTIA-100",
  "fullName": "ANA RUIZ"
}
```

### Sample Responses

#### 200 (Enregistrement trouvé)

```json
{
  "data": {
    "documentNumber": "8-0224-02444",
    "fullName": "ANA RUIZ",
    "licenseNumber": "JTIA-100",
    "status": "IDONEO"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètre manquant)

```json
{
  "code": "MissingParameter",
  "message": "One of cedula/documentNumber, idoneidad/licenseNumber, or fullName must be provided."
}
```

#### 404 (Introuvable)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Non autorisé)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source indisponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

La consultation de **licence JTIA** lit l'idoneidad des ingénieurs, architectes et techniciens. Envoyez `documentNumber` (ou `cedula`), `licenseNumber` (ou `idoneidad`) ou `fullName`. Une cédula qui ne se normalise pas répond 409. Sans ligne au conseil, c'est un 404 `NotFound`.

## Ce que l'appel renvoie

- Cédula normalisée
- `licenseNumber` et `fullName`
- `status`

## Cas d'usage

- Vérifiez un ingénieur avant un permis de construire.
- Cherchez par cédula si vous n'avez pas la licence.
- Cherchez par nom si vous n'avez que le contrat.

---

## Référence de l'API

### Remarques

- Envoyez une cédula, une licence ou un nom.
- Une cédula de forme invalide est un 409.
- Sans ligne JTIA, c'est un 404 `NotFound`.
- Envoyez un JWT Bearer dans l'en-tête `Authorization`.
- Le JSON d'exemple illustre les champs. Un appel réel renvoie l'enregistrement des valeurs envoyées.
- N'envoyez pas d'indicateur de contournement du cache. Cette page ne documente que les paramètres client.

---

## Bac à sable

| Scénario | Paramètres | Résultat |
| :--- | :--- | :--- |
| Enregistrement à la source | `documentNumber: "8-224-2444"` | 200 avec la cédula normalisée et la licence. |
| Valeur obligatoire absente | Omettez la cédula, la licence et le nom | 409 MissingParameter. |
| Valeur inconnue | `documentNumber: "1-1-1"` | 409 si la cédula ne se normalise pas, ou 404 si la JTIA n'a pas de ligne. |

401 lorsque le jeton Bearer est absent ou refusé.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pa/professional/jtia
```

- Paramètres de requête : `documentNumber`, `licenseNumber`, `fullName`
