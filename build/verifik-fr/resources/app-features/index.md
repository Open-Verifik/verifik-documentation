# Smart-Agent App Features Catalog

> Comprehensive guide to the Verifik App Features catalog, endpoint definitions, dynamic parameter dependencies, pricing, and execution modes.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/app-features/

> **INFO: Catalog Engine**
App Features represent the atomic building blocks of the Verifik platform. Every verification endpoint across identity, background screening, vehicle registries, business verification, and biometrics is registered as an **App Feature**, governing input validation, pricing, and dynamic UI rendering in **Smart-Agent** at [ai.verifik.co/postman](https://ai.verifik.co/postman).

In the Verifik ecosystem, an **App Feature** defines the contract and runtime behavior of a specific verification service. Rather than hardcoding validation rules, UI forms, or parameter definitions on client applications, Verifik exposes the catalog programmatically.

Clients, integrations, and the Smart-Agent web platform dynamically fetch App Features to render form fields, validate payloads before submission, calculate credit costs, and route requests to the correct service endpoints.

---

## AppFeature Schema Anatomy

Each App Feature record contains rich structural metadata that dictates its lifecycle, execution pipeline, and input schema:

```json
{
  "_id": "64e3f190bc1e92001a123456",
  "code": "co_citizen",
  "name": "Colombia - Citizen Identity Validation",
  "nameES": "Colombia - Validación de Cédula de Ciudadanía",
  "description": "Validates official identification credentials against national civil registries.",
  "descriptionES": "Valida documentos de identidad oficiales contra registros civiles nacionales.",
  "country": "CO",
  "baseCategory": "identity",
  "group": "smartCheck",
  "url": "v2/colombia/citizen",
  "price": 0.15,
  "smartCheckPrice": 0.15,
  "feeType": "fixed",
  "dependencies": [
    {
      "name": "documentType",
      "label": "Document Type",
      "labelES": "Tipo de Documento",
      "type": "string",
      "required": true,
      "enum": ["CC", "TI", "CE"],
      "default": "CC"
    },
    {
      "name": "documentNumber",
      "label": "Document Number",
      "labelES": "Número de Documento",
      "type": "string",
      "required": true,
      "regex": "^[0-9]{6,12}$",
      "placeholder": "e.g. 1234567890"
    }
  ]
}
```

### Core Schema Fields

| Field | Type | Description |
|---|---|---|
| `code` | `string` | Unique alphanumeric identifier for the feature (e.g., `co_citizen`, `world_api_dea`, `mx_curp`). |
| `name` / `nameES` | `string` | Human-readable title in English and Spanish for display in catalogs and dashboards. |
| `description` / `descriptionES` | `string` | Comprehensive description of the verification scope and expected outputs. |
| `country` | `string` | ISO 3166-1 alpha-2 country code (e.g., `CO`, `US`, `MX`, `BR`, `CL`) or `ALL` for international watchlists. |
| `baseCategory` | `string` | Domain taxonomy: `identity`, `background-check`, `vehicle`, `business`, `financial`, `biometrics`. |
| `group` | `string` | Execution mode: `apiRequest` (direct REST endpoint), `smartCheck` (interactive UI service), `biometrics`. |
| `url` | `string` | Relative path of the corresponding REST API execution endpoint. |
| `price` / `smartCheckPrice` | `number` | Credit consumption per successful consultation. |
| `feeType` | `string` | Billing pricing model (`fixed`, `hybrid`, `tiered`). |
| `dependencies` | `Array` | Structured parameter definitions used for form generation and input validation. |

---

## The Dependencies System

The `dependencies` array allows clients to build dynamic, self-validating interfaces without writing custom code for each endpoint.

### Dependency Object Properties
- `name`: Exact parameter key passed in the request body or query string.
- `label` & `labelES`: Localized labels for input field rendering.
- `type`: Data type (`string`, `number`, `boolean`, `date`, `file`, `select`).
- `required`: Boolean indicating whether the field is mandatory.
- `enum`: List of accepted scalar options for dropdown/select inputs.
- `regex`: Regular expression string for client-side and server-side validation.
- `requiredWhen`: Conditional logic rules (e.g., field $Y$ is required only when field $X$ has value `"CE"`).
- `placeholder`: Sample input value displayed to the user.

---

## Dynamic UI Generation in Smart-Agent

Smart-Agent ([ai.verifik.co/postman](https://ai.verifik.co/postman)) uses the App Features catalog to provide zero-code verification workflows:

1. **Catalog Exploration**: Users browse services by country, category, and pricing.
2. **Form Synthesis**: When a service is selected, the Smart-Agent UI dynamically constructs inputs based on the `dependencies` array, attaching appropriate regex validators and dropdown selectors.
3. **SmartBatch CSV Generation**: The `dependencies` schema automatically defines the expected header columns and validation constraints when preparing bulk CSV templates.

---

## Querying the App Features Catalog via API

You can programmatically explore available features, pricing, and required parameters using our public and authenticated endpoints.

### 1. List All Public Features
Retrieve the complete catalog of active verification capabilities:

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features?country=CO&category=identity" \
  -H "Accept: application/json"
```

#### Node.js

```javascript
const axios = require('axios');

async function fetchCatalog() {
  try {
    const response = await axios.get('https://api.verifik.co/v2/public/app-features', {
      params: { country: 'CO', category: 'identity' }
    });
    console.log(`Found ${response.data.data.length} services:`);
    response.data.data.forEach(feature => {
      console.log(`- [${feature.code}] ${feature.name} (${feature.url})`);
    });
  } catch (error) {
    console.error('Error fetching catalog:', error.message);
  }
}

fetchCatalog();
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/public/app-features"
params = {"country": "CO", "category": "identity"}

response = requests.get(url, params=params)
data = response.json()

for feature in data.get("data", []):
    print(f"- [{feature.get('code')}] {feature.get('name')} -> {feature.get('url')}")
```

### 2. Inspect a Specific App Feature
Fetch the exact dependency requirements for a single service code:

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/co_citizen" \
  -H "Accept: application/json"
```

### 3. List Subscribed Features for Your Organization
Retrieve the list of features enabled for your API token, including custom negotiated credit pricing:

```bash
curl -X GET "https://api.verifik.co/v2/app-features/my-list" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 4. List Supported Countries
Retrieve the list of all countries currently supported in the catalog:

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/countries" \
  -H "Accept: application/json"
```

---

## Invoking an Endpoint from Feature Metadata

Once an application inspects the App Feature definition, it can execute the service dynamically:

```javascript
const axios = require('axios');

async function executeDynamicFeature(featureCode, inputValues, userJwt) {
  // 1. Get feature metadata
  const metaRes = await axios.get(`https://api.verifik.co/v2/public/app-features/${featureCode}`);
  const feature = metaRes.data.data;

  // 2. Validate required dependencies
  for (const dep of feature.dependencies) {
    if (dep.required && !inputValues[dep.name]) {
      throw new Error(`Missing mandatory parameter: ${dep.name}`);
    }
  }

  // 3. Dispatch execution to target URL
  const executionRes = await axios.post(
    `https://api.verifik.co/${feature.url}`,
    inputValues,
    {
      headers: {
        'Authorization': `Bearer ${userJwt}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return executionRes.data;
}
```

---

## Best Practices

1. **Cache Catalog Responses**: App Feature definitions change infrequently. Cache responses in memory or Redis for up to 1 hour to optimize performance.
2. **Leverage Regex Constraints**: Use `dep.regex` on client forms to provide instant typing feedback before sending requests to the API.
3. **Respect Credit Costs**: Check `price` or `smartCheckPrice` to notify end-users of credit consumption prior to confirmation.
