# Guía de Webhooks

> Guía completa sobre los tres pipelines de webhooks de Verifik, esquemas de payload en tiempo real, verificación HMAC-SHA256, rotación de secretos sin interrupciones, reintentos e idempotencia.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/

> **INFO: Notificaciones de Eventos en Tiempo Real**
Los webhooks permiten que Verifik envíe callbacks HTTP `POST` en tiempo real a tu backend cada vez que un flujo asíncrono cambia de estado, eliminando la necesidad de sondeo (*polling*) en **SmartEnroll (KYC y HumanID)**, **Vivacidad de Documentos**, **SmartScan**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartAccess Auth** y **Reports B2C**.

---

## Arquitectura de Tres Pipelines de Webhooks

Verifik opera tres pipelines especializados según el producto que estés integrando:

| Pipeline | API de Gestión | Productos Cubiertos | Formato del Payload | Encabezado de Firma | Política de Reintentos |
| --- | --- | --- | --- | --- | --- |
| **1. Webhooks Core de Plataforma** | `/v2/webhooks` y `/v2/webhook-events` | **SmartEnroll**, **SmartScan**, **Vivacidad de Documentos**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartSign** | `{ "type": "<evento>", "object": { ... } }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` (rotación dual `v1` por 24 h; webhooks heredados sin firma hasta rotar) | **6 reintentos**: `1m`, `5m`, `15m`, `1h`, `4h`, `12h` (±10% jitter; sin reintento en `410 Gone`) |
| **2. Webhooks de Autenticación SmartAccess** | `/v3/auth/webhooks` | Ciclo de vida de usuarios y sesiones **SmartAccess** (13 eventos `auth.*`) | `{ "id", "event", "timestamp", "data" }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` | Entrega asíncrona administrada ([Webhooks SmartAccess](/verifik-es/acceso/usuarios-sesiones-webhooks)) |
| **3. Webhooks Reports B2C** | `/v3/reports-b2c/webhooks` | Órdenes **Reports B2C**, compras de paquetes, exportación PDF y enlaces compartidos | `{ "webhook_type", "status", "order_id" / "pack_order_id", "data" }` | `X-Signature-V2` (HMAC-SHA256 sobre JSON canónico) + `X-Signature-V2-Previous` (ventana de gracia de 24 h) | **3 intentos**: inicial + `15s`, `60s` ([Webhooks Reports B2C](/verifik-es/resources/reports-b2c-webhooks)) |

---

## Webhooks Core de Plataforma (`/v2/webhooks`)

### Estructura del Payload

Cada entrega del pipeline Core es un HTTP `POST` con `Content-Type: application/json` y una envoltura JSON de dos campos:

```json
{
  "type": "onboarding_app_registration_completed",
  "object": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "status": "COMPLETED",
    "project": "66df24f4c80823e06a348010",
    "projectFlow": "66df24f4c80823e06a348019",
    "email": "user@example.com",
    "phone": "+573001234567",
    "zelfKey": {
      "enabled": true,
      "mode": "human_id",
      "outputFormat": "qr_code"
    },
    "createdAt": "2026-10-30T22:24:10.000Z",
    "updatedAt": "2026-10-30T22:25:00.000Z"
  }
}
```

- **`type`** — Nombre completo del evento. En eventos asociados a un `ProjectFlow` (SmartEnroll / login), incluye el prefijo `${projectFlow.type}_` (por ejemplo, `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`). Los eventos a nivel de producto usan su propio prefijo (`document_liveness_completed`, `fleet_alert_soat_expiring`, `smart_batch_batch_completed`).
- **`object`** — Instantánea de la entidad principal (`appRegistration`, `documentValidation`, `documentLiveness`, `emailValidation`, `phoneValidation`, `biometricValidation`, `fleetAlert`, `batch`, etc.). Los códigos OTP sensibles se eliminan antes del envío.

Consulta el catálogo completo en [Eventos soportados](/verifik-es/resources/eventos-soportados).

### Encabezados HTTP Estándar

Cada intento de entrega del pipeline Core incluye:

| Encabezado | Descripción |
| --- | --- |
| `User-Agent` | `Verifik-Webhooks/2.0` |
| `X-Verifik-Event` | Cadena exacta del `type` del evento |
| `X-Verifik-Event-Id` | Identificador único y estable compartido entre todos los reintentos — úsalo como clave de **idempotencia** |
| `X-Verifik-Timestamp` | Marca de tiempo Unix (segundos) en que Verifik firmó y despachó el intento |
| `X-Verifik-Attempt` | Contador de intento basado en 1 (`1` para el envío inicial, `2`–`7` para reintentos) |
| `X-Verifik-Signature` | Firma HMAC-SHA256 con formato `t=<unix>,v1=<hex>` (o `t=<unix>,v1=<actualHex>,v1=<anteriorHex>` durante una ventana de rotación de 24 horas) |

> **TIP: Compatibilidad Retroactiva para Webhooks Existentes**
Los nuevos webhooks creados mediante `POST /v2/webhooks` generan automáticamente un secreto `whsec_...` (devuelto **una sola vez** al crear) y firman todas las entregas con `X-Verifik-Signature`. Los webhooks creados anteriormente continúan entregándose con todos los encabezados de metadatos `X-Verifik-*` (sin firma) hasta que invoques [`POST /v2/webhooks/:id/rotate-secret`](/verifik-es/resources/rotar-secreto-webhook) para activar la firma HMAC sin tiempo de inactividad.

### Filtrado de Suscripción de Eventos (`events`)

Por defecto (`events: []`), un webhook recibe todos los eventos de sus `ProjectFlow` vinculados o de su alcance de producto. Puedes filtrar entregas pasando un arreglo `events` al crear o actualizar un webhook:

- **Nombres exactos**: `["onboarding_app_registration_completed", "onboarding_document_liveness_failed", "document_liveness_failed"]`
- **Comodines de prefijo**: `["onboarding_*", "document_liveness_*", "fleet_*", "smart_batch_*"]`
- **Todos los eventos**: `[]` o `["*"]`

> **NOTE: Eventos Independientes de Vivacidad de Documentos**
Los eventos de producto `document_liveness_completed` y `document_liveness_failed` emitidos por llamadas directas a `POST /v2/document-liveness` o re-ejecuciones desde SmartScan se envían a webhooks activos del cliente que se suscriban explícitamente a `document_liveness_*`, `document_liveness_completed` o `document_liveness_failed`. Los fallos de vivacidad en el Paso 2 de SmartEnroll (`onboarding_document_liveness_failed`) siempre se envían al webhook vinculado al `ProjectFlow`.

---

## Verificación de Firma e Idempotencia

Verifik calcula `X-Verifik-Signature` usando **HMAC-SHA256** sobre el cuerpo UTF-8 exacto sin procesar, precedido por la marca de tiempo:

```text
signed_payload = "<timestamp>.<raw_request_body>"
expected_hex   = HMAC-SHA256(signing_secret, signed_payload)
```

Para validar webhooks Core de forma segura:

1. Lee los **bytes exactos sin parsear** del cuerpo HTTP antes de que un parser JSON altere espacios o el orden de claves.
2. Extrae `t=<timestamp>` y **todas** las firmas `v1=<hex>` de `X-Verifik-Signature` (pueden llegar dos valores `v1` durante una rotación de 24 h).
3. Rechaza solicitudes cuya diferencia entre `t` y la hora Unix actual supere **300 segundos** (5 minutos) para prevenir ataques de repetición (*replay*).
4. Calcula `HMAC-SHA256(secret, "<timestamp>.<rawBody>")` y compáralo con cada firma `v1` usando comparación en **tiempo constante**.
5. Deduplica usando `X-Verifik-Event-Id` en tu base de datos o caché para garantizar procesamiento idempotente.

#### Node.js (Express)

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const processedEventIds = new Set(); // Usa Redis o tu base de datos en producción

function verifyVerifikSignature(rawBody, signatureHeader, secret, toleranceSec = 300) {
  if (!signatureHeader || !secret) return false;

  let timestamp = null;
  const signatures = [];
  for (const part of signatureHeader.split(',')) {
    const [key, value] = part.trim().split('=');
    if (key === 't') timestamp = Number(value);
    if (key === 'v1' && value) signatures.push(value);
  }

  if (!Number.isFinite(timestamp) || signatures.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSec) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, 'utf8');
    return sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);
  });
}

app.post(
  '/webhooks/verifik',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const rawBody = req.body.toString('utf8');
    const sigHeader = req.headers['x-verifik-signature'];
    const eventId = req.headers['x-verifik-event-id'];

    if (!verifyVerifikSignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'Firma de webhook inválida' });
    }

    if (eventId && processedEventIds.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEventIds.add(eventId);

    const { type, object } = JSON.parse(rawBody);
    res.status(200).json({ received: true });

    console.log('Evento Verifik verificado:', { eventId, type, id: object?._id });
  }
);

app.listen(3000, () => console.log('Receptor webhook escuchando en el puerto 3000'));
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET ?? '';

function verifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  let timestamp = NaN;
  const v1List: string[] = [];

  for (const segment of header.split(',')) {
    const [k, v] = segment.trim().split('=');
    if (k === 't') timestamp = Number(v);
    if (k === 'v1' && v) v1List.push(v);
  }

  if (!Number.isFinite(timestamp) || v1List.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return v1List.some((candidate) => {
    const buf = Buffer.from(candidate, 'utf8');
    return buf.length === expectedBuf.length && crypto.timingSafeEqual(buf, expectedBuf);
  });
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const sigHeader = req.headers.get('x-verifik-signature');
  const eventId = req.headers.get('x-verifik-event-id');

  if (!verifySignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
    return NextResponse.json({ error: 'Firma inválida' }, { status: 401 });
  }

  const { type, object } = JSON.parse(rawBody);
  console.log('Webhook Verifik:', { eventId, type, entityId: object?._id });

  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request, status

app = FastAPI()
WEBHOOK_SECRET = os.environ.get("VERIFIK_WEBHOOK_SECRET", "")
PROCESSED_EVENTS: set[str] = set()  # Reemplaza con Redis o base de datos en producción

def verify_verifik_signature(raw_body: bytes, header: str | None, secret: str, tolerance_sec: int = 300) -> bool:
    if not header or not secret:
        return False

    timestamp = None
    signatures: list[str] = []
    for part in header.split(","):
        if "=" not in part:
            continue
        key, val = part.strip().split("=", 1)
        if key == "t" and val.isdigit():
            timestamp = int(val)
        elif key == "v1" and val:
            signatures.append(val)

    if timestamp is None or not signatures:
        return False
    if abs(int(time.time()) - timestamp) > tolerance_sec:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(secret.encode("utf-8"), signed_payload, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, sig) for sig in signatures)

@app.post("/webhooks/verifik")
async def handle_verifik_webhook(request: Request):
    raw_body = await request.body()
    sig_header = request.headers.get("x-verifik-signature")
    event_id = request.headers.get("x-verifik-event-id")

    if not verify_verifik_signature(raw_body, sig_header, WEBHOOK_SECRET):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Firma inválida")

    if event_id and event_id in PROCESSED_EVENTS:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED_EVENTS.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    print(f"Evento verificado {event_id}: {payload.get('type')}")

    return {"received": True}
```

#### Go (net/http)

```go
package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"log"
	"math"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

var (
	webhookSecret = os.Getenv("VERIFIK_WEBHOOK_SECRET")
	seenEvents    sync.Map // Usa Redis o restricción UNIQUE en SQL en producción
)

func verifySignature(rawBody []byte, header, secret string) bool {
	if header == "" || secret == "" {
		return false
	}
	var ts int64
	var sigs []string
	for _, part := range strings.Split(header, ",") {
		kv := strings.SplitN(strings.TrimSpace(part), "=", 2)
		if len(kv) != 2 {
			continue
		}
		if kv[0] == "t" {
			ts, _ = strconv.ParseInt(kv[1], 10, 64)
		} else if kv[0] == "v1" && kv[1] != "" {
			sigs = append(sigs, kv[1])
		}
	}
	if ts == 0 || len(sigs) == 0 {
		return false
	}
	if math.Abs(float64(time.Now().Unix()-ts)) > 300 {
		return false
	}

	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(strconv.FormatInt(ts, 10) + "."))
	mac.Write(rawBody)
	expected := hex.EncodeToString(mac.Sum(nil))

	for _, sig := range sigs {
		if hmac.Equal([]byte(expected), []byte(sig)) {
			return true
		}
	}
	return false
}

func webhookHandler(w http.ResponseWriter, r *http.Request) {
	rawBody, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "error al leer el cuerpo", http.StatusBadRequest)
		return
	}

	if !verifySignature(rawBody, r.Header.Get("X-Verifik-Signature"), webhookSecret) {
		http.Error(w, "firma inválida", http.StatusUnauthorized)
		return
	}

	eventID := r.Header.Get("X-Verifik-Event-Id")
	if eventID != "" {
		if _, loaded := seenEvents.LoadOrStore(eventID, true); loaded {
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"received":true,"duplicate":true}`))
			return
		}
	}

	var envelope struct {
		Type   string         `json:"type"`
		Object map[string]any `json:"object"`
	}
	if err := json.Unmarshal(rawBody, &envelope); err != nil {
		http.Error(w, "json inválido", http.StatusBadRequest)
		return
	}

	log.Printf("Evento Verifik verificado %s: %s", eventID, envelope.Type)
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"received":true}`))
}

func main() {
	http.HandleFunc("/webhooks/verifik", webhookHandler)
	log.Fatal(http.ListenAndServe(":3000", nil))
}
```

---

## Garantías de Entrega, Reintentos y Seguridad

### Despacho No Bloqueante y Timeouts
El despacho de webhooks Core se ejecuta de forma asíncrona para que un endpoint lento o caído nunca añada latencia a los pasos de SmartEnroll ni a las verificaciones del usuario final. Cada webhook permite configurar `timeoutMs` (por defecto **`10000` ms**, rango permitido `2000`–`15000` ms). Cualquier respuesta HTTP `2xx` se registra como entrega exitosa.

### Calendario de Reintentos Exponenciales
Si tu servidor responde fuera de `2xx`, agota el tiempo de espera o falla la red, Verifik programa hasta **6 reintentos automáticos** con ±10% de *jitter*:

| Intento de Reintento | Espera tras el Fallo Anterior |
| --- | --- |
| Reintento 1 (`X-Verifik-Attempt: 2`) | **1 minuto** |
| Reintento 2 (`X-Verifik-Attempt: 3`) | **5 minutos** |
| Reintento 3 (`X-Verifik-Attempt: 4`) | **15 minutos** |
| Reintento 4 (`X-Verifik-Attempt: 5`) | **1 hora** |
| Reintento 5 (`X-Verifik-Attempt: 6`) | **4 horas** |
| Reintento 6 (`X-Verifik-Attempt: 7`) | **12 horas** |

- **Sin reintentos en `410 Gone` ni bloqueos SSRF**: Responder HTTP `410 Gone` detiene permanentemente los reintentos para esa entrega.
- **Soporte de `Retry-After`**: Ante respuestas HTTP `429` o `503`, Verifik respeta encabezados `Retry-After` numéricos (entre `60` y `3600` segundos).
- **Reenvío manual**: Puedes inspeccionar y reenviar cualquier evento en cualquier momento mediante [`PUT /v2/webhook-events/:id/resend`](/verifik-es/resources/eventos-de-webhook).

### Protección SSRF y Exigencia de HTTPS
- Las URLs de webhook en producción deben utilizar **`https://`** con un certificado TLS válido.
- Direcciones IP privadas, hosts locales (`localhost`, `127.0.0.1`, `::1`), IPs de metadatos en la nube (`169.254.169.254`) y nombres de host internos son bloqueados automáticamente antes de abrir la conexión saliente.

### Retención Efímera de Datos y Eventos Terminales
Cuando un proyecto SmartEnroll tiene habilitada la **Retención de Datos (modo efímero)**, Verifik despacha el evento terminal (`onboarding_app_registration_completed`, `onboarding_app_registration_failed` u `onboarding_app_registration_completed_without_kyc`) **antes** de purgar los datos personales y artefactos biométricos según tu ventana configurada. Almacena los campos que necesites al recibir el evento terminal. Consulta [Retención de Datos](/verifik-es/smartenroll/retencion-de-datos).

---

## Recursos Relacionados

- [Integración de Webhooks](/verifik-es/resources/integracion-webhook) — Configuración local con Express `express.raw()`, verificación HMAC y `POST /v2/webhooks/test`
- [Eventos soportados](/verifik-es/resources/eventos-soportados) — Catálogo completo de sufijos y nombres `type` del pipeline Core
- [Webhooks de Smart Enroll (KYC)](/verifik-es/resources/smart-enroll-kyc-webhooks) — Línea de tiempo de onboarding, Vivacidad de Documentos Paso 2, HumanID (`zelfKey`) y revisión manual
- [Webhooks de SmartFleet](/verifik-es/resources/smart-fleet-webhooks) — Eventos `fleet_alert_*` de monitoreo vehicular
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks) — Eventos `smart_batch_*` de reportes y lotes
- [Webhooks de Reports B2C](/verifik-es/resources/reports-b2c-webhooks) — Firma JSON canónica y eventos de órdenes en `/v3/reports-b2c/webhooks`
- [Webhooks de SmartAccess Auth](/verifik-es/acceso/usuarios-sesiones-webhooks) — Eventos `auth.*` en `/v3/auth/webhooks`
- [El Objeto Webhook](/verifik-es/resources/webhooks/el-objeto-de-webhook) · [Crear un Webhook](/verifik-es/resources/webhooks/crear-un-webhook) · [Probar un Webhook](/verifik-es/resources/probar-un-webhook) · [Rotar Secreto de Webhook](/verifik-es/resources/rotar-secreto-webhook) · [Eventos de Webhook y Reenvío](/verifik-es/resources/eventos-de-webhook)
