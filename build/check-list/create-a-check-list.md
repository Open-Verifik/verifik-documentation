# Create a checklist

> Create a Check List with a name, countries, and optional services
> Canonical docs: https://docs.verifik.co/check-list/create-a-check-list/

### Endpoint

**POST** `https://api.verifik.co/v2/check-lists`

Creates a list owned by the client on the JWT. The response data object includes _id — store it for later GET, PUT, and DELETE calls. Default status is draft.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Display name. Trimmed, 1–150 characters. Example: `KYC Colombia`. |
| `countries` | `string[]` | No | — | Country names you operate in (for example Colombia). Duplicates are dropped. Default []. |
| `domains` | `string[]` | No | — | Optional tabs: people, vehicles, businesses. Default []. |
| `featureCodes` | `string[]` | No | — | AppFeature code values to save on the list. Default []. |
| `status` | `string` | No | — | draft (default) or active. Organizer label only — both work the same. |

### Example Request Body

```json
{
  "name": "KYC Colombia",
  "countries": [
    "Colombia"
  ],
  "domains": [],
  "featureCodes": [],
  "status": "draft"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6aa224c87034a338385c28c0",
    "client": "507f1f77bcf86cd799439013",
    "name": "KYC Colombia",
    "countries": [
      "Colombia"
    ],
    "domains": [],
    "featureCodes": [],
    "status": "draft",
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
  }
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"name\" is required",
  "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
  "message": "check_list_invalid_feature",
  "code": "check_list_invalid_feature"
}
```

#### 409 country mismatch

```json
{
  "message": "check_list_feature_country_mismatch",
  "code": "check_list_feature_country_mismatch"
}
```

Create a Check List on the authenticated client. `name` is required. Countries, domains, and feature codes are optional on create — you can add services later with [Update a checklist](/check-list/update-a-check-list).

Saving the list does not run lookups and does not spend credits. In Smart-Agent, create lands you back on the dashboard; this API returns the new document immediately.

### Notes

- `name` is the only required field. You can create an empty list and add `featureCodes` later.
- Countries are stored as you send them (for example `Colombia`). They are not ISO codes.
- `status` does not change server behavior. Draft and active lists both work.
- Unknown `domains` values fail validation. Allowed values: `people`, `vehicles`, `businesses`.
- Creating a list does not spend credits. Running a saved service is a normal catalog call.
- There is no execute-checklist endpoint. See [Check List](/check-list) and [SmartBatch](/smart-batch).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/check-lists
```

- Body params: `name`, `countries`, `domains`, `featureCodes`, `status`
