# Vue d'ensemble des Webhooks

> Guide complet des trois pipelines webhook de Verifik, des payloads en temps réel, de la vérification de signature HMAC-SHA256, de la rotation sans interruption, des tentatives et de l'idempotence.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/webhooks/

> **INFO: Callbacks d'événements en temps réel**
Les webhooks permettent à Verifik d'envoyer des callbacks HTTP `POST` en temps réel à votre backend dès qu'un workflow asynchrone change d'état — éliminant le polling sur **SmartEnroll (KYC & HumanID)**, **Document Liveness**, **SmartScan**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartAccess Auth** et **Reports B2C**.

---

## Architecture Webhook à trois pipelines

Verifik exploite trois pipelines webhook dédiés à chaque surface produit. Choisissez le pipeline correspondant au produit que vous intégrez :

| Pipeline | API de gestion | Produits couverts | Enveloppe de payload | En-tête de signature | Politique de tentatives |
| --- | --- | --- | --- | --- | --- |
| **1. Webhooks Plateforme Core** | `/v2/webhooks` et `/v2/webhook-events` | **SmartEnroll**, **SmartScan**, **Vivacité des documents**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartSign** | `{ "type": "<event>", "object": { ... } }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` (double `v1` pendant 24 h lors d'une rotation ; les anciens webhooks restent non signés jusqu'à rotation) | **6 tentatives** : `1m`, `5m`, `15m`, `1h`, `4h`, `12h` (gigue ±10 % ; arrêt définitif sur `410 Gone`) |
| **2. Webhooks SmartAccess Auth** | `/v3/auth/webhooks` | Cycle de vie identité et sessions **SmartAccess** (13 événements `auth.*`) | `{ "id", "type", "created", "data" }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` | Livraison asynchrone gérée avec inspection des échecs ([Webhooks SmartAccess](/verifik-fr/access/users-sessions-webhooks)) |
| **3. Webhooks Reports B2C** | `/v3/reports-b2c/webhooks` | Commandes **Reports B2C**, achats de packs, exports PDF, liens de partage | `{ "webhook_type", "status", "order_id" / "pack_order_id", "data" }` | `X-Signature-V2` (HMAC-SHA256 sur JSON canonique) + `X-Signature-V2-Previous` (grâce 24 h) | **3 tentatives** : initiale + `15s`, `60s` ([Webhooks Reports B2C](/verifik-fr/resources/reports-b2c-webhooks)) |

---

## Webhooks Plateforme Core (`/v2/webhooks`)

### Enveloppe de payload

Chaque webhook Plateforme Core est livré via une requête HTTP `POST` avec `Content-Type: application/json` et une enveloppe JSON plate à deux champs :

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

- **`type`** — Nom complet de l'événement. Pour les événements liés à un ProjectFlow (SmartEnroll / connexion SmartAccess), `type` est préfixé par `${projectFlow.type}_` (ex. `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`). Les événements produit utilisent leur préfixe produit (ex. `document_liveness_completed`, `fleet_alert_soat_expiring`, `smart_batch_batch_completed`).
- **`object`** — Instantané de l'entité principale (`appRegistration`, `documentValidation`, `documentLiveness`, `emailValidation`, `phoneValidation`, `biometricValidation`, `fleetAlert`, `batch`, etc.). Les codes OTP sensibles sont supprimés avant envoi.

Consultez [Événements pris en charge](/verifik-fr/resources/supported-events) pour le catalogue complet.

### En-têtes de livraison standard

Chaque livraison Plateforme Core inclut les en-têtes HTTP suivants :

| En-tête | Description |
| --- | --- |
| `User-Agent` | `Verifik-Webhooks/2.0` |
| `X-Verifik-Event` | Chaîne exacte du `type` de l'événement (identique à `payload.type`) |
| `X-Verifik-Event-Id` | Identifiant unique et stable partagé sur toutes les tentatives — utilisez cette clé pour l'**idempotence** |
| `X-Verifik-Timestamp` | Horodatage Unix (en secondes) auquel Verifik a signé et envoyé la tentative |
| `X-Verifik-Attempt` | Compteur de tentative basé sur 1 (`1` pour l'envoi initial, `2`–`7` pour les réessais) |
| `X-Verifik-Signature` | Signature HMAC-SHA256 au format `t=<unix>,v1=<hex>` (ou `t=<unix>,v1=<actuel>,v1=<précédent>` pendant la fenêtre de rotation de 24 h) |

> **TIP: Compatibilité ascendante pour les webhooks existants**
Les nouveaux webhooks créés via `POST /v2/webhooks` génèrent automatiquement un secret de signature `whsec_...` (renvoyé **une seule fois** à la création) et signent chaque requête sortante avec `X-Verifik-Signature`. Les anciens webhooks créés avant l'activation de la signature continuent de recevoir les en-têtes `X-Verifik-*` (non signés) jusqu'à ce que vous appeliez [`POST /v2/webhooks/:id/rotate-secret`](/verifik-fr/resources/rotate-webhook-secret) pour activer HMAC sans interruption.

### Filtrage des abonnements d'événements (`events`)

Par défaut (`events: []`), un webhook reçoit tous les événements de ses ProjectFlows ou produits liés. Vous pouvez restreindre les livraisons en fournissant un tableau `events` lors de la création ou de la mise à jour :

- **Noms exacts** : `["onboarding_app_registration_completed", "onboarding_document_liveness_failed", "document_liveness_failed"]`
- **Jokers de préfixe** : `["onboarding_*", "document_liveness_*", "fleet_*", "smart_batch_*"]`
- **Tous les événements** : `[]` ou `["*"]`

> **NOTE: Événements Document Liveness autonomes**
Les événements produit Document Liveness (`document_liveness_completed` et `document_liveness_failed`) émis par `POST /v2/document-liveness` autonome ou les ré-exécutions SmartScan sont envoyés aux webhooks client actifs abonnés explicitement à `document_liveness_*`, `document_liveness_completed` ou `document_liveness_failed`. Les échecs de vivacité de l'étape 2 SmartEnroll (`onboarding_document_liveness_failed`) sont toujours livrés au webhook lié au ProjectFlow.

---

## Vérification de signature et idempotence

Verifik calcule `X-Verifik-Signature` via **HMAC-SHA256** sur le corps UTF-8 brut exact préfixé par l'horodatage :

```text
signed_payload = "<timestamp>.<raw_request_body>"
expected_hex   = HMAC-SHA256(signing_secret, signed_payload)
```

Pour vérifier en toute sécurité les webhooks Plateforme Core entrants :

1. Lisez les **octets bruts exacts du corps de la requête** avant qu'un parseur JSON ne modifie les espaces ou l'ordre des clés.
2. Extrayez `t=<timestamp>` et **toutes** les signatures `v1=<hex>` de `X-Verifik-Signature` (il peut y avoir deux entrées `v1` pendant la fenêtre de rotation de 24 heures).
3. Rejetez les requêtes dont l'horodatage `t` s'écarte de l'heure Unix actuelle de plus de **300 secondes** (5 minutes) pour prévenir les attaques par rejeu.
4. Calculez `HMAC-SHA256(secret, "<timestamp>.<rawBody>")` et comparez avec chaque signature `v1` à l'aide d'une **comparaison en temps constant**.
5. Dédupliquez avec `X-Verifik-Event-Id` dans votre base de données ou cache afin que chaque livraison réessayée ne soit traitée qu'une seule fois.

#### Node.js (Express)

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const processedEventIds = new Set();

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
      return res.status(401).json({ error: 'Invalid webhook signature' });
    }

    if (eventId && processedEventIds.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEventIds.add(eventId);

    const { type, object } = JSON.parse(rawBody);
    res.status(200).json({ received: true });

    console.log('Verified Verifik event:', { eventId, type, id: object?._id });
  }
);

app.listen(3000, () => console.log('Webhook listener running on port 3000'));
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
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const { type, object } = JSON.parse(rawBody);
  console.log('Verifik webhook:', { eventId, type, entityId: object?._id });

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
PROCESSED_EVENTS: set[str] = set()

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
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid signature")

    if event_id and event_id in PROCESSED_EVENTS:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED_EVENTS.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    event_type = payload.get("type")
    entity = payload.get("object", {})
    print(f"Verified event {event_id}: {event_type} ({entity.get('_id')})")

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
	seenEvents    sync.Map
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
		http.Error(w, "failed to read body", http.StatusBadRequest)
		return
	}

	if !verifySignature(rawBody, r.Header.Get("X-Verifik-Signature"), webhookSecret) {
		http.Error(w, "invalid signature", http.StatusUnauthorized)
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
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}

	log.Printf("Verified Verifik event %s: %s", eventID, envelope.Type)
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

## Garanties de livraison, tentatives et sécurité

### Envoi non bloquant et délais d'expiration
L'envoi des webhooks Plateforme Core est asynchrone afin que des endpoints clients lents ou indisponibles n'ajoutent jamais de latence aux parcours SmartEnroll ou de vérification. Chaque webhook dispose d'un `timeoutMs` configurable (par défaut **`10000` ms**, plage autorisée `2000`–`15000` ms). Toute réponse HTTP `2xx` est enregistrée comme réussie.

### Calendrier de tentatives exponentiel
Si votre serveur renvoie un statut non-`2xx`, expire ou rencontre une erreur réseau, Verifik planifie jusqu'à **6 tentatives automatiques** avec une gigue de ±10 % :

| Tentative | Délai après l'échec précédent |
| --- | --- |
| Tentative 1 (`X-Verifik-Attempt: 2`) | **1 minute** |
| Tentative 2 (`X-Verifik-Attempt: 3`) | **5 minutes** |
| Tentative 3 (`X-Verifik-Attempt: 4`) | **15 minutes** |
| Tentative 4 (`X-Verifik-Attempt: 5`) | **1 heure** |
| Tentative 5 (`X-Verifik-Attempt: 6`) | **4 heures** |
| Tentative 6 (`X-Verifik-Attempt: 7`) | **12 heures** |

- **Aucun réessai sur `410 Gone` ou blocage SSRF** : renvoyer HTTP `410 Gone` arrête définitivement les tentatives pour cette livraison.
- **Support de `Retry-After`** : sur HTTP `429` ou `503`, Verifik respecte l'en-tête numérique `Retry-After` (borné entre `60` et `3600` secondes).
- **Renvoi manuel** : tout événement peut être inspecté et renvoyé à tout moment via [`PUT /v2/webhook-events/:id/resend`](/verifik-fr/resources/webhook-events).

### Protection SSRF et obligation HTTPS
- Les URL de webhook en production doivent utiliser **`https://`** avec un certificat TLS valide.
- Les plages d'adresses IP privées, hôtes de bouclage (`localhost`, `127.0.0.1`, `::1`), adresses de métadonnées cloud (`169.254.169.254`) et noms d'hôtes internes sont bloqués par le validateur SSRF de Verifik avant toute connexion sortante.

### Rétention éphémère des données et événements terminaux
Lorsqu'un projet SmartEnroll active la **Rétention des données (mode `ephemeral`)**, Verifik livre l'événement webhook terminal (`onboarding_app_registration_completed`, `onboarding_app_registration_failed` ou `onboarding_app_registration_completed_without_kyc`) **avant** de purger les données PII et les artefacts biométriques selon votre fenêtre de rétention. Persistez toujours les champs nécessaires dès réception de l'événement terminal. Voir [Rétention des données](/verifik-fr/smartenroll/data-retention).

---

## Ressources associées

- [Guide d'intégration Webhook](/verifik-fr/resources/webhook-integration) — Configuration locale avec Express `express.raw()`, vérification HMAC et `POST /v2/webhooks/test`
- [Événements pris en charge](/verifik-fr/resources/supported-events) — Catalogue complet des suffixes et noms complets `type` de la Plateforme Core
- [Webhooks Smart Enroll (KYC)](/verifik-fr/resources/smart-enroll-kyc-webhooks) — Chronologie d'onboarding, Document Liveness étape 2, HumanID (`zelfKey`) et révision manuelle
- [Webhooks SmartFleet](/verifik-fr/resources/smart-fleet-webhooks) — Événements de surveillance véhicule `fleet_alert_*`
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks) — Événements de cycle de vie des rapports et lots `smart_batch_*`
- [Webhooks Reports B2C](/verifik-fr/resources/reports-b2c-webhooks) — `/v3/reports-b2c/webhooks`, signature JSON canonique et événements de commande
- [Webhooks SmartAccess Auth](/verifik-fr/access/users-sessions-webhooks) — `/v3/auth/webhooks` (événements `auth.*`)
- [L'objet Webhook](/verifik-fr/resources/the-webhook-object) · [Créer un Webhook](/verifik-fr/resources/create-a-webhook) · [Tester un Webhook](/verifik-fr/resources/test-a-webhook) · [Rotation du secret Webhook](/verifik-fr/resources/rotate-webhook-secret) · [Événements et renvoi de Webhook](/verifik-fr/resources/webhook-events)
