# The Webhook Object

> Canonical docs: https://docs.verifik.co/resources/the-webhook-object/
### Overview

The Webhook object represents webhook configurations for receiving notifications from Verifik to your backend.

### Attributes

#### `client`

**Type:** string (reference id)
**Required:** Yes

Reference to the client associated with the webhook. This is a required field that links the webhook to a specific client.

#### `projectFlow`

**Type:** Array of string (reference id)
**Required:** No

Array of references to `ProjectFlow` objects. If no project flows are provided, this field defaults to an empty array. Linking or unlinking a ProjectFlow updates both `projectFlow.integrations.webhook` and legacy `projectFlow.webhook`.

#### `batchConfigurations`

**Type:** Array of string (reference id)
**Required:** No

Array of references to SmartBatch / SmartReports batch configurations associated with this webhook.

#### `events`

**Type:** Array of string
**Required:** No

Optional list of event types to subscribe to. An empty array `[]` (or `["*"]`) subscribes to all events for linked ProjectFlows and products. Supports exact event names (e.g., `onboarding_app_registration_completed`, `document_liveness_failed`) and prefix wildcards (e.g., `onboarding_*`, `document_liveness_*`, `fleet_*`, `smart_batch_*`).

#### `signingSecretPreview`

**Type:** String | null
**Required:** No (read-only)

Masked preview of the webhook's active HMAC-SHA256 signing secret (e.g., `whsec_••••7e6f`). The full `signingSecret` is returned **once** on `POST /v2/webhooks` creation or `POST /v2/webhooks/:id/rotate-secret`, and is stored encrypted at rest.

#### `timeoutMs`

**Type:** Number
**Required:** No

Per-request HTTP delivery timeout in milliseconds. Defaults to `10000` (allowed range `2000`–`15000`).

#### `statistics`

**Type:** Object
**Required:** No

Stores statistical data related to the webhook. By default, this field is an empty object `{}`.

#### `isActive`

**Type:** Boolean
**Required:** Yes

Indicates whether the webhook is active. This is a required field and must be set to either `true` or `false`.

#### `name`

**Type:** String
**Required:** Yes

The name of the webhook. This is a required field and must be provided as a string.

#### `url`

**Type:** String
**Required:** Yes

The URL endpoint that the webhook will send notifications to. This is a required field and must be provided as a valid string.

#### `description`

**Type:** String
**Required:** No

A brief description of the webhook. This is an optional field and can be used to add more context or details about the webhook.

#### `notification`

**Type:** Object
**Required:** No

Contains notification settings for the webhook. The object has the following optional sub-fields:

* **email** - `String` - Optional - Email address to which notifications will be sent.
* **success** - `Boolean` - Optional - Indicates whether to send notifications on successful events. Defaults to `false`.
* **fail** - `Boolean` - Optional - Indicates whether to send notifications on failure events. Defaults to `true`.

### Example Object

```json
{
  "_id": "66df272bf82f3bfab17dea9b",
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "batchConfigurations": [],
  "events": ["onboarding_*", "document_liveness_*"],
  "signingSecretPreview": "whsec_••••7e6f",
  "timeoutMs": 10000,
  "statistics": {},
  "isActive": true,
  "name": "KYC & Document Liveness Webhook",
  "url": "https://api.example.com/webhooks/verifik",
  "description": "Receives signed SmartEnroll and Document Liveness callbacks.",
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  }
}
```

### Features

- **Client Association**: Links webhooks to specific clients
- **Project Flow Integration**: Connect webhooks to multiple project flows
- **Notification Settings**: Configure email notifications for success/failure events
- **Statistics Tracking**: Monitor webhook performance and usage
- **Flexible Configuration**: Optional fields for custom descriptions and settings
