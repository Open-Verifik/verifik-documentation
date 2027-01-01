# Visão geral dos Webhooks

> Guia completo dos três pipelines de webhook da Verifik, payloads em tempo real, verificação de assinatura HMAC-SHA256, rotação sem interrupção, retentativas e idempotência.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/webhooks/

> **INFO: Callbacks de eventos em tempo real**
Os webhooks permitem que a Verifik envie callbacks HTTP `POST` em tempo real para o seu backend sempre que um fluxo assíncrono muda de estado — eliminando loops de polling em **SmartEnroll (KYC & HumanID)**, **Document Liveness**, **SmartScan**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartAccess Auth** e **Reports B2C**.

---

## Arquitetura de Webhooks em três pipelines

A Verifik opera três pipelines de webhook dedicados para cada produto. Escolha o pipeline correspondente à sua integração:

| Pipeline | API de gerenciamento | Produtos cobertos | Envelope do payload | Cabeçalho de assinatura | Política de tentativas |
| --- | --- | --- | --- | --- | --- |
| **1. Webhooks Plataforma Core** | `/v2/webhooks` e `/v2/webhook-events` | **SmartEnroll**, **SmartScan**, **Vivacidade de documentos**, **SmartFleet**, **SmartBatch / SmartReports**, **SmartSign** | `{ "type": "<event>", "object": { ... } }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` (rotação dupla `v1` por 24h; webhooks legados permanecem sem assinatura até rotação) | **6 tentativas**: `1m`, `5m`, `15m`, `1h`, `4h`, `12h` (jitter ±10%; sem nova tentativa em `410 Gone`) |
| **2. Webhooks SmartAccess Auth** | `/v3/auth/webhooks` | Ciclo de vida de identidade e sessões **SmartAccess** (13 eventos `auth.*`) | `{ "id", "type", "created", "data" }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` | Entrega assíncrona gerenciada com inspeção de falhas ([Webhooks SmartAccess](/verifik-pt/access/users-sessions-webhooks)) |
| **3. Webhooks Reports B2C** | `/v3/reports-b2c/webhooks` | Pedidos **Reports B2C**, pacotes pré-pagos, exportações em PDF e links compartilhados | `{ "webhook_type", "status", "order_id" / "pack_order_id", "data" }` | `X-Signature-V2` (HMAC-SHA256 sobre JSON canônico) + `X-Signature-V2-Previous` (carência de 24h) | **3 tentativas**: inicial + `15s`, `60s` ([Webhooks Reports B2C](/verifik-pt/resources/reports-b2c-webhooks)) |

---

## Webhooks Plataforma Core (`/v2/webhooks`)

### Envelope do payload

Cada webhook da Plataforma Core é entregue via HTTP `POST` com `Content-Type: application/json` e um envelope JSON plano de dois campos:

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

- **`type`** — Nome completo do evento. Para eventos ligados a um ProjectFlow (SmartEnroll / login SmartAccess), `type` recebe o prefixo `${projectFlow.type}_` (ex.: `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`). Eventos de produto usam o prefixo do próprio produto (ex.: `document_liveness_completed`, `fleet_alert_soat_expiring`, `smart_batch_batch_completed`).
- **`object`** — Snapshot da entidade principal (`appRegistration`, `documentValidation`, `documentLiveness`, `emailValidation`, `phoneValidation`, `biometricValidation`, `fleetAlert`, `batch` etc.). Códigos OTP sensíveis são removidos antes do envio.

Consulte [Eventos suportados](/verifik-pt/resources/supported-events) para o catálogo completo.

### Cabeçalhos padrão de entrega

Cada entrega da Plataforma Core inclui os seguintes cabeçalhos HTTP:

| Cabeçalho | Descrição |
| --- | --- |
| `User-Agent` | `Verifik-Webhooks/2.0` |
| `X-Verifik-Event` | String exata do `type` do evento (igual a `payload.type`) |
| `X-Verifik-Event-Id` | ID de evento único e estável compartilhado entre todas as tentativas — use esta chave para **idempotência** |
| `X-Verifik-Timestamp` | Timestamp Unix (em segundos) em que a Verifik assinou e enviou a tentativa |
| `X-Verifik-Attempt` | Contador de tentativas iniciado em 1 (`1` para envio inicial, `2`–`7` para retentativas) |
| `X-Verifik-Signature` | Assinatura HMAC-SHA256 no formato `t=<unix>,v1=<hex>` (ou `t=<unix>,v1=<atual>,v1=<anterior>` durante a janela de rotação de 24h) |

> **TIP: Compatibilidade retroativa para webhooks existentes**
Novos webhooks criados via `POST /v2/webhooks` geram automaticamente um segredo de assinatura `whsec_...` (retornado **uma única vez** na criação) e assinam todas as requisições com `X-Verifik-Signature`. Webhooks legados criados antes da introdução da assinatura continuam recebendo os cabeçalhos `X-Verifik-*` (sem assinatura) até que você chame [`POST /v2/webhooks/:id/rotate-secret`](/verifik-pt/resources/rotate-webhook-secret) para habilitar HMAC sem downtime.

### Filtragem de assinatura de eventos (`events`)

Por padrão (`events: []`), um webhook recebe todos os eventos dos ProjectFlows ou produtos vinculados. Você pode filtrar entregas informando o array `events` ao criar ou atualizar o webhook:

- **Nomes exatos**: `["onboarding_app_registration_completed", "onboarding_document_liveness_failed", "document_liveness_failed"]`
- **Curingas por prefixo**: `["onboarding_*", "document_liveness_*", "fleet_*", "smart_batch_*"]`
- **Todos os eventos**: `[]` ou `["*"]`

> **NOTE: Eventos autônomos de Document Liveness**
Eventos de produto Document Liveness (`document_liveness_completed` e `document_liveness_failed`) emitidos por `POST /v2/document-liveness` independente ou reexecuções SmartScan são enviados aos webhooks ativos que assinam explicitamente `document_liveness_*`, `document_liveness_completed` ou `document_liveness_failed`. Falhas de prova de vida na etapa 2 do SmartEnroll (`onboarding_document_liveness_failed`) são sempre entregues ao webhook vinculado ao ProjectFlow.

---

## Verificação de assinatura e idempotência

A Verifik calcula `X-Verifik-Signature` usando **HMAC-SHA256** sobre o corpo bruto exato em UTF-8 prefixado pelo timestamp:

```text
signed_payload = "<timestamp>.<raw_request_body>"
expected_hex   = HMAC-SHA256(signing_secret, signed_payload)
```

Para verificar webhooks da Plataforma Core com segurança:

1. Leia os **bytes brutos exatos do corpo da requisição** antes que qualquer parser JSON altere espaços ou a ordem das chaves.
2. Extraia `t=<timestamp>` e **todas** as assinaturas `v1=<hex>` de `X-Verifik-Signature` (pode haver duas entradas `v1` durante a janela de rotação de 24 horas).
3. Rejeite requisições cujo timestamp `t` difira da hora Unix atual em mais de **300 segundos** (5 minutos) para impedir ataques de replay.
4. Calcule `HMAC-SHA256(secret, "<timestamp>.<rawBody>")` e compare com cada assinatura `v1` usando **comparação em tempo constante**.
5. Deduplique usando `X-Verifik-Event-Id` no seu banco de dados ou cache para que entregas reenviadas sejam processadas no máximo uma vez.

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

## Garantias de entrega, tentativas e segurança

### Envio não bloqueante e timeouts
O disparo dos webhooks da Plataforma Core ocorre de forma assíncrona para que endpoints lentos ou indisponíveis nunca adicionem latência às chamadas de SmartEnroll ou verificação. Cada webhook possui um `timeoutMs` configurável (padrão **`10000` ms**, intervalo permitido `2000`–`15000` ms). Qualquer resposta HTTP `2xx` é registrada como entregue.

### Agenda exponencial de tentativas
Se o seu servidor retornar um status diferente de `2xx`, exceder o timeout ou sofrer erro de rede, a Verifik agenda até **6 tentativas automáticas** com jitter de ±10%:

| Tentativa | Atraso após a falha anterior |
| --- | --- |
| Tentativa 1 (`X-Verifik-Attempt: 2`) | **1 minuto** |
| Tentativa 2 (`X-Verifik-Attempt: 3`) | **5 minutos** |
| Tentativa 3 (`X-Verifik-Attempt: 4`) | **15 minutos** |
| Tentativa 4 (`X-Verifik-Attempt: 5`) | **1 hora** |
| Tentativa 5 (`X-Verifik-Attempt: 6`) | **4 horas** |
| Tentativa 6 (`X-Verifik-Attempt: 7`) | **12 horas** |

- **Sem nova tentativa em `410 Gone` ou bloqueio SSRF**: retornar HTTP `410 Gone` interrompe permanentemente as retentativas para essa entrega.
- **Suporte a `Retry-After`**: em respostas HTTP `429` ou `503`, a Verifik respeita o cabeçalho numérico `Retry-After` (limitado entre `60` e `3600` segundos).
- **Reenvio manual**: qualquer evento pode ser inspecionado e reenviado a qualquer momento via [`PUT /v2/webhook-events/:id/resend`](/verifik-pt/resources/webhook-events).

### Proteção SSRF e exigência de HTTPS
- URLs de webhook em produção devem usar **`https://`** com certificado TLS válido.
- Faixas de IP privadas, hosts locais (`localhost`, `127.0.0.1`, `::1`), IPs de metadados de nuvem (`169.254.169.254`) e hostnames internos são bloqueados pelo validador SSRF da Verifik antes de abrir qualquer conexão.

### Retenção efêmera de dados e eventos terminais
Quando um projeto SmartEnroll ativa **Retenção de Dados (modo `ephemeral`)**, a Verifik entrega o evento webhook terminal (`onboarding_app_registration_completed`, `onboarding_app_registration_failed` ou `onboarding_app_registration_completed_without_kyc`) **antes** de expurgar os dados PII e artefatos biométricos conforme sua janela de retenção. Persista sempre os campos necessários ao receber o evento terminal. Veja [Retenção de dados](/verifik-pt/smartenroll/data-retention).

---

## Recursos relacionados

- [Guia de integração de Webhook](/verifik-pt/resources/webhook-integration) — Configuração local com Express `express.raw()`, verificação HMAC e `POST /v2/webhooks/test`
- [Eventos suportados](/verifik-pt/resources/supported-events) — Catálogo completo de sufixos e nomes `type` da Plataforma Core
- [Webhooks do Smart Enroll (KYC)](/verifik-pt/resources/smart-enroll-kyc-webhooks) — Linha do tempo de onboarding, Document Liveness etapa 2, HumanID (`zelfKey`) e revisão manual
- [Webhooks do SmartFleet](/verifik-pt/resources/smart-fleet-webhooks) — Eventos de monitoramento veicular `fleet_alert_*`
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks) — Eventos de ciclo de vida de relatórios e lotes `smart_batch_*`
- [Webhooks Reports B2C](/verifik-pt/resources/reports-b2c-webhooks) — `/v3/reports-b2c/webhooks`, assinatura JSON canônica e eventos de pedidos
- [Webhooks SmartAccess Auth](/verifik-pt/access/users-sessions-webhooks) — `/v3/auth/webhooks` (eventos `auth.*`)
- [O objeto Webhook](/verifik-pt/resources/the-webhook-object) · [Criar um Webhook](/verifik-pt/resources/create-a-webhook) · [Testar um Webhook](/verifik-pt/resources/test-a-webhook) · [Rotacionar segredo do Webhook](/verifik-pt/resources/rotate-webhook-secret) · [Eventos e reenvio de Webhook](/verifik-pt/resources/webhook-events)
