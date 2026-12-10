---
id: authentication
title: Authentication
description: Authenticate with Verifik REST APIs using JWT Bearer tokens obtained via Email OTP, Phone OTP, or Smart-Agent Settings.
slug: /authentication/authentication
---

# Authentication

Verifik APIs authenticate requests using **JSON Web Tokens (JWT)** passed in the `Authorization: Bearer <VERIFIK_TOKEN>` header.

JSON Web Tokens follow the open [RFC 7519](https://tools.ietf.org/html/rfc7519) standard for representing claims securely between two parties. You can decode and inspect token claims at [JWT.IO](https://jwt.io).

Because Verifik uses passwordless authentication, API tokens can either be created directly in [Smart-Agent → Settings → API Keys](https://ai.verifik.co/settings/api-key) or requested programmatically via Email or Phone **one-time passwords (OTPs)**.

## Authentication Methods

- **[API Key Access via Email](/authentication/api-key-access-via-email)** — Request and confirm an Email OTP to receive a JWT access token.
- **[API Key Access via Phone](/authentication/api-key-access-via-phone)** — Request and confirm an SMS/WhatsApp Phone OTP to receive a JWT access token.
- **[Renew your token (JWT)](/authentication/renew-your-token-jwt)** — Refresh an active token before its 30-day expiration.
- **[Create new token & revoke previous tokens](/authentication/create-new-token-and-revoke-previous-tokens)** — Rotate credentials immediately and invalidate all previously issued tokens.
