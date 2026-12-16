# Rotar Secreto de Webhook

> Rota el secreto de firma HMAC-SHA256 de un webhook con una ventana de gracia de doble firma de 24 horas para rotación sin interrupciones.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/rotar-secreto-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/{id}/rotate-secret`

Genera un nuevo secreto de firma HMAC-SHA256 (whsec_) para un webhook y mantiene el secreto anterior durante un periodo de gracia de 24 horas. Durante esa ventana, Verifik envía firmas duales v1 en X-Verifik-Signature para desplegar el nuevo secreto sin tiempo de inactividad.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único (_id) del webhook a rotar. Example: `66df272bf82f3bfab17dea9b`. |

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df272bf82f3bfab17dea9b",
    "signingSecret": "whsec_9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f",
    "signingSecretPreview": "whsec_••••7e6f",
    "previousSigningSecretExpiresAt": "2026-10-31T22:25:00.000Z"
  }
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "webhook_not_found"
}
```

## Rotación con Doble Firma sin Interrupciones

1. Invoca `POST /v2/webhooks/:id/rotate-secret` y guarda de forma segura el `signingSecret` (`whsec_...`) devuelto una sola vez. No podrá recuperarse nuevamente después de esta respuesta.
2. Durante las próximas **24 horas** (hasta `previousSigningSecretExpiresAt`), cada entrega incluirá ambas firmas en `X-Verifik-Signature`:
   ```text
   X-Verifik-Signature: t=1761863100,v1=<hmac_nuevo_secreto>,v1=<hmac_secreto_anterior>
   ```
3. Despliega el nuevo secreto en tu receptor de webhooks. Como los verificadores estándar comprueban **todas** las entradas `v1=` del encabezado, el tráfico se verifica sin interrupciones antes y después del despliegue.
4. Los webhooks heredados sin firma también pueden llamar a este endpoint para habilitar la firma HMAC inmediatamente.

Referencia Markdown en Texto Plano

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/{id}/rotate-secret
```

- Parámetros de ruta: `id` (requerido)
