# The Webhook Object

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-webhook-object/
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

Array of references to `ProjectFlow` objects. If no project flows are provided, this field defaults to an empty array.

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
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "statistics": {},
  "isActive": true,
  "name": "Payment Processor Webhook",
  "url": "https://example.com/webhook-endpoint",
  "description": "This webhook handles payment processing notifications.",
  "notification": {
    "email": "notify@example.com",
    "success": true,
    "fail": false
  }
}
```

### Features

- **Client Association**: Links webhooks to specific clients
- **Project Flow Integration**: Connect webhooks to multiple project flows
- **Notification Settings**: Configure email notifications for success/failure events
- **Statistics Tracking**: Monitor webhook performance and usage
- **Flexible Configuration**: Optional fields for custom descriptions and settings
