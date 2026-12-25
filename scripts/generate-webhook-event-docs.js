#!/usr/bin/env node
"use strict";

/**
 * Generates and validates Verifik's Canonical Webhook Event Reference artifacts
 * across all 7 documentation locales (`en`, `es`, `fr`, `pt`, `ko`, `ja`, `zh`):
 *   1. Validates `src/data/webhook-events-catalog.json` (schema, EN/ES parity, valid JSON,
 *      lifecycle links, and ZERO confidential upstream/third-party vendor leaks).
 *   2. Emits `static/webhooks-events-catalog.json` (public machine-readable spec).
 *   3. Emits standalone MDX pages for all 7 locales (84 x 7 = 588 pages):
 *        - docs/resources/webhooks/events/<slugEn>.mdx
 *        - docs-es/resources/webhooks/eventos/<slugEs>.mdx
 *        - docs-{fr,pt,ko,ja,zh}/resources/webhooks/events/<slugEn>.mdx
 *   4. Emits `src/data/webhook-events-sidebar.generated.json` for all 7 `sidebars*.js` files.
 *
 * Usage:
 *   node scripts/generate-webhook-event-docs.js          # generate all files
 *   node scripts/generate-webhook-event-docs.js --check  # validate & fail on drift
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const CATALOG_PATH = path.join(ROOT, "src", "data", "webhook-events-catalog.json");
const PUBLIC_CATALOG_PATH = path.join(ROOT, "static", "webhooks-events-catalog.json");
const SIDEBAR_OUT_PATH = path.join(ROOT, "src", "data", "webhook-events-sidebar.generated.json");

const CHECK_MODE = process.argv.includes("--check");

const LOCALES = ["en", "es", "fr", "pt", "ko", "ja", "zh"];

const LOCALE_CONFIG = {
	en: {
		dir: path.join(ROOT, "docs", "resources", "webhooks", "events"),
		slugField: "slugEn",
		slugPrefix: "/resources/webhooks/events",
		routePrefix: "/resources/webhooks/events",
		docIdPrefix: "resources/webhooks/events",
		supportedEventsHref: "/resources/supported-events",
		pipelineDocsPath: {
			core_v2: "/resources/webhooks",
			reports_b2c_v3: "/resources/reports-b2c-webhooks",
			smart_access_v3: "/access/users-sessions-webhooks",
		},
	},
	es: {
		dir: path.join(ROOT, "docs-es", "resources", "webhooks", "eventos"),
		slugField: "slugEs",
		slugPrefix: "/resources/webhooks/eventos",
		routePrefix: "/verifik-es/resources/webhooks/eventos",
		docIdPrefix: "resources/webhooks/eventos",
		supportedEventsHref: "/verifik-es/resources/eventos-soportados",
		pipelineDocsPath: {
			core_v2: "/verifik-es/resources/webhooks",
			reports_b2c_v3: "/verifik-es/resources/reports-b2c-webhooks",
			smart_access_v3: "/verifik-es/acceso/usuarios-sesiones-webhooks",
		},
	},
	fr: {
		dir: path.join(ROOT, "docs-fr", "resources", "webhooks", "events"),
		slugField: "slugEn",
		slugPrefix: "/resources/webhooks/events",
		routePrefix: "/verifik-fr/resources/webhooks/events",
		docIdPrefix: "resources/webhooks/events",
		supportedEventsHref: "/verifik-fr/resources/supported-events",
		pipelineDocsPath: {
			core_v2: "/verifik-fr/resources/webhooks",
			reports_b2c_v3: "/verifik-fr/resources/reports-b2c-webhooks",
			smart_access_v3: "/verifik-fr/access/users-sessions-webhooks",
		},
	},
	pt: {
		dir: path.join(ROOT, "docs-pt", "resources", "webhooks", "events"),
		slugField: "slugEn",
		slugPrefix: "/resources/webhooks/events",
		routePrefix: "/verifik-pt/resources/webhooks/events",
		docIdPrefix: "resources/webhooks/events",
		supportedEventsHref: "/verifik-pt/resources/supported-events",
		pipelineDocsPath: {
			core_v2: "/verifik-pt/resources/webhooks",
			reports_b2c_v3: "/verifik-pt/resources/reports-b2c-webhooks",
			smart_access_v3: "/verifik-pt/access/users-sessions-webhooks",
		},
	},
	ko: {
		dir: path.join(ROOT, "docs-ko", "resources", "webhooks", "events"),
		slugField: "slugEn",
		slugPrefix: "/resources/webhooks/events",
		routePrefix: "/verifik-ko/resources/webhooks/events",
		docIdPrefix: "resources/webhooks/events",
		supportedEventsHref: "/verifik-ko/resources/supported-events",
		pipelineDocsPath: {
			core_v2: "/verifik-ko/resources/webhooks",
			reports_b2c_v3: "/verifik-ko/resources/reports-b2c-webhooks",
			smart_access_v3: "/verifik-ko/access/users-sessions-webhooks",
		},
	},
	ja: {
		dir: path.join(ROOT, "docs-ja", "resources", "webhooks", "events"),
		slugField: "slugEn",
		slugPrefix: "/resources/webhooks/events",
		routePrefix: "/verifik-ja/resources/webhooks/events",
		docIdPrefix: "resources/webhooks/events",
		supportedEventsHref: "/verifik-ja/resources/supported-events",
		pipelineDocsPath: {
			core_v2: "/verifik-ja/resources/webhooks",
			reports_b2c_v3: "/verifik-ja/resources/reports-b2c-webhooks",
			smart_access_v3: "/verifik-ja/access/users-sessions-webhooks",
		},
	},
	zh: {
		dir: path.join(ROOT, "docs-zh", "resources", "webhooks", "events"),
		slugField: "slugEn",
		slugPrefix: "/resources/webhooks/events",
		routePrefix: "/verifik-zh/resources/webhooks/events",
		docIdPrefix: "resources/webhooks/events",
		supportedEventsHref: "/verifik-zh/resources/supported-events",
		pipelineDocsPath: {
			core_v2: "/verifik-zh/resources/webhooks",
			reports_b2c_v3: "/verifik-zh/resources/reports-b2c-webhooks",
			smart_access_v3: "/verifik-zh/access/users-sessions-webhooks",
		},
	},
};

const SIDEBAR_TITLE = {
	en: "Event Reference",
	es: "Referencia de Eventos",
	fr: "Référence des événements",
	pt: "Referência de Eventos",
	ko: "이벤트 레퍼런스",
	ja: "イベントリファレンス",
	zh: "事件参考",
};

const SIDEBAR_GROUP_LABELS = {
	en: {
		smart_enroll: "SmartEnroll & KYC",
		document_liveness: "Document Liveness",
		biometrics: "Biometrics & Face",
		smart_fleet: "SmartFleet",
		smart_reports: "SmartReports & Batch",
		reports_b2c: "Reports B2C",
		smart_access: "SmartAccess Auth",
	},
	es: {
		smart_enroll: "SmartEnroll y KYC",
		document_liveness: "Vivacidad Documental",
		biometrics: "Biometría y Rostro",
		smart_fleet: "SmartFleet",
		smart_reports: "SmartReports y Lotes",
		reports_b2c: "Reports B2C",
		smart_access: "SmartAccess Auth",
	},
	fr: {
		smart_enroll: "SmartEnroll et KYC",
		document_liveness: "Vivacité documentaire",
		biometrics: "Biométrie et visage",
		smart_fleet: "SmartFleet",
		smart_reports: "SmartReports et lots",
		reports_b2c: "Reports B2C",
		smart_access: "SmartAccess Auth",
	},
	pt: {
		smart_enroll: "SmartEnroll e KYC",
		document_liveness: "Prova de Vida Documental",
		biometrics: "Biometria e Rosto",
		smart_fleet: "SmartFleet",
		smart_reports: "SmartReports e Lotes",
		reports_b2c: "Reports B2C",
		smart_access: "SmartAccess Auth",
	},
	ko: {
		smart_enroll: "SmartEnroll 및 KYC",
		document_liveness: "문서 라이브니스",
		biometrics: "생체인증 및 얼굴",
		smart_fleet: "SmartFleet",
		smart_reports: "SmartReports 및 배치",
		reports_b2c: "Reports B2C",
		smart_access: "SmartAccess 인증",
	},
	ja: {
		smart_enroll: "SmartEnroll & KYC",
		document_liveness: "書類ライブネス",
		biometrics: "生体認証 & 顔",
		smart_fleet: "SmartFleet",
		smart_reports: "SmartReports & バッチ",
		reports_b2c: "Reports B2C",
		smart_access: "SmartAccess 認証",
	},
	zh: {
		smart_enroll: "SmartEnroll 与 KYC",
		document_liveness: "证件活体检测",
		biometrics: "生物识别与人脸",
		smart_fleet: "SmartFleet",
		smart_reports: "SmartReports 与批量",
		reports_b2c: "Reports B2C",
		smart_access: "SmartAccess 认证",
	},
};

const PIPELINE_LABELS = {
	en: {
		core_v2: "Core Platform (/v2/webhooks)",
		reports_b2c_v3: "Reports B2C (/v3/reports-b2c/webhooks)",
		smart_access_v3: "SmartAccess Auth (/v3/auth/webhooks)",
	},
	es: {
		core_v2: "Plataforma Core (/v2/webhooks)",
		reports_b2c_v3: "Reports B2C (/v3/reports-b2c/webhooks)",
		smart_access_v3: "SmartAccess Auth (/v3/auth/webhooks)",
	},
	fr: {
		core_v2: "Plateforme Core (/v2/webhooks)",
		reports_b2c_v3: "Reports B2C (/v3/reports-b2c/webhooks)",
		smart_access_v3: "SmartAccess Auth (/v3/auth/webhooks)",
	},
	pt: {
		core_v2: "Plataforma Core (/v2/webhooks)",
		reports_b2c_v3: "Reports B2C (/v3/reports-b2c/webhooks)",
		smart_access_v3: "SmartAccess Auth (/v3/auth/webhooks)",
	},
	ko: {
		core_v2: "코어 플랫폼 (/v2/webhooks)",
		reports_b2c_v3: "Reports B2C (/v3/reports-b2c/webhooks)",
		smart_access_v3: "SmartAccess 인증 (/v3/auth/webhooks)",
	},
	ja: {
		core_v2: "コアプラットフォーム (/v2/webhooks)",
		reports_b2c_v3: "Reports B2C (/v3/reports-b2c/webhooks)",
		smart_access_v3: "SmartAccess 認証 (/v3/auth/webhooks)",
	},
	zh: {
		core_v2: "核心平台 (/v2/webhooks)",
		reports_b2c_v3: "Reports B2C (/v3/reports-b2c/webhooks)",
		smart_access_v3: "SmartAccess 认证 (/v3/auth/webhooks)",
	},
};

const DOMAIN_LABELS = {
	en: {
		smart_enroll_registration: "App Registration (SmartEnroll)",
		smart_enroll_email: "Email OTP Validation",
		smart_enroll_phone: "Phone OTP Validation",
		smart_enroll_documents: "Document Validation & Step 2 Liveness",
		document_liveness: "Document Liveness (Standalone)",
		biometrics: "Biometrics & Face Verification",
		information_validation: "Information & Background Checks",
		smart_fleet: "SmartFleet Monitoring",
		smart_reports: "SmartReports & SmartBatch",
		reports_b2c: "Reports B2C Orders & Packs",
		smart_access: "SmartAccess Auth & Sessions",
	},
	es: {
		smart_enroll_registration: "Registro de Aplicación (SmartEnroll)",
		smart_enroll_email: "Validación OTP por Email",
		smart_enroll_phone: "Validación OTP por Teléfono",
		smart_enroll_documents: "Validación Documental y Vivacidad Paso 2",
		document_liveness: "Vivacidad Documental (Independiente)",
		biometrics: "Biometría y Comparación Facial",
		information_validation: "Información y Antecedentes",
		smart_fleet: "Monitoreo SmartFleet",
		smart_reports: "SmartReports y SmartBatch",
		reports_b2c: "Órdenes y Paquetes Reports B2C",
		smart_access: "SmartAccess Auth y Sesiones",
	},
	fr: {
		smart_enroll_registration: "Inscription d'application (SmartEnroll)",
		smart_enroll_email: "Validation OTP par e-mail",
		smart_enroll_phone: "Validation OTP par téléphone",
		smart_enroll_documents: "Validation documentaire et vivacité étape 2",
		document_liveness: "Vivacité documentaire (autonome)",
		biometrics: "Biométrie et vérification faciale",
		information_validation: "Informations et vérifications d'antécédents",
		smart_fleet: "Surveillance SmartFleet",
		smart_reports: "SmartReports et SmartBatch",
		reports_b2c: "Commandes et packs Reports B2C",
		smart_access: "SmartAccess Auth et sessions",
	},
	pt: {
		smart_enroll_registration: "Registro de Aplicação (SmartEnroll)",
		smart_enroll_email: "Validação OTP por E-mail",
		smart_enroll_phone: "Validação OTP por Telefone",
		smart_enroll_documents: "Validação Documental e Prova de Vida Etapa 2",
		document_liveness: "Prova de Vida Documental (Independente)",
		biometrics: "Biometria e Verificação Facial",
		information_validation: "Informações e Verificação de Antecedentes",
		smart_fleet: "Monitoramento SmartFleet",
		smart_reports: "SmartReports e SmartBatch",
		reports_b2c: "Pedidos e Pacotes Reports B2C",
		smart_access: "SmartAccess Auth e Sessões",
	},
	ko: {
		smart_enroll_registration: "앱 등록 (SmartEnroll)",
		smart_enroll_email: "이메일 OTP 검증",
		smart_enroll_phone: "전화번호 OTP 검증",
		smart_enroll_documents: "문서 검증 및 2단계 라이브니스",
		document_liveness: "문서 라이브니스 (단독)",
		biometrics: "생체인증 및 얼굴 비교",
		information_validation: "정보 및 신원 조회",
		smart_fleet: "SmartFleet 모니터링",
		smart_reports: "SmartReports 및 SmartBatch",
		reports_b2c: "Reports B2C 주문 및 팩",
		smart_access: "SmartAccess 인증 및 세션",
	},
	ja: {
		smart_enroll_registration: "アプリ登録 (SmartEnroll)",
		smart_enroll_email: "メール OTP 検証",
		smart_enroll_phone: "電話番号 OTP 検証",
		smart_enroll_documents: "本人確認書類検証 & ステップ 2 ライブネス",
		document_liveness: "書類ライブネス（単体）",
		biometrics: "生体認証 & 顔照合",
		information_validation: "情報・バックグラウンド照会",
		smart_fleet: "SmartFleet モニタリング",
		smart_reports: "SmartReports & SmartBatch",
		reports_b2c: "Reports B2C 注文 & パック",
		smart_access: "SmartAccess 認証 & セッション",
	},
	zh: {
		smart_enroll_registration: "应用注册 (SmartEnroll)",
		smart_enroll_email: "邮箱 OTP 验证",
		smart_enroll_phone: "手机 OTP 验证",
		smart_enroll_documents: "证件验证与第 2 步活体检测",
		document_liveness: "证件活体检测（独立调用）",
		biometrics: "生物识别与人脸比对",
		information_validation: "信息与背景核验",
		smart_fleet: "SmartFleet 车队监控",
		smart_reports: "SmartReports 与 SmartBatch",
		reports_b2c: "Reports B2C 订单与套餐",
		smart_access: "SmartAccess 认证与会话",
	},
};

const SECTION_HEADINGS = {
	en: {
		whyAndWhen: "## Why & When It Fires",
		edgeCases: "### Edge Cases & Operational Notes",
		lifecycle: "## Event Lifecycle",
		preceding: "**Typical preceding events:**",
		next: "**Possible next events:**",
		delivery: "## Delivery, Signing & Retry Contract",
		headers: "## Sample HTTP Headers",
		payload: "## Sample JSON Payload",
		fields: "## Field Reference",
		actions: "## Recommended Backend Actions",
		receivers: "## Receiver Implementation Examples",
		test: "## Test This Event",
		related: "## Related Resources",
	},
	es: {
		whyAndWhen: "## Por qué y cuándo se dispara",
		edgeCases: "### Casos borde y notas operativas",
		lifecycle: "## Ciclo de vida del evento",
		preceding: "**Eventos previos habituales:**",
		next: "**Posibles eventos siguientes:**",
		delivery: "## Contrato de entrega, firma y reintentos",
		headers: "## Encabezados HTTP de ejemplo",
		payload: "## Payload JSON de ejemplo",
		fields: "## Referencia de campos",
		actions: "## Acciones recomendadas en tu backend",
		receivers: "## Ejemplos de receptor",
		test: "## Probar este evento",
		related: "## Recursos relacionados",
	},
	fr: {
		whyAndWhen: "## Pourquoi et quand il se déclenche",
		edgeCases: "### Cas limites et notes opérationnelles",
		lifecycle: "## Cycle de vie de l'événement",
		preceding: "**Événements précédents habituels :**",
		next: "**Événements suivants possibles :**",
		delivery: "## Contrat de livraison, signature et tentatives",
		headers: "## En-têtes HTTP d'exemple",
		payload: "## Payload JSON d'exemple",
		fields: "## Référence des champs",
		actions: "## Actions backend recommandées",
		receivers: "## Exemples d'implémentation du récepteur",
		test: "## Tester cet événement",
		related: "## Ressources associées",
	},
	pt: {
		whyAndWhen: "## Por que e quando dispara",
		edgeCases: "### Casos de borda e notas operacionais",
		lifecycle: "## Ciclo de vida do evento",
		preceding: "**Eventos anteriores típicos:**",
		next: "**Possíveis próximos eventos:**",
		delivery: "## Contrato de entrega, assinatura e tentativas",
		headers: "## Cabeçalhos HTTP de exemplo",
		payload: "## Payload JSON de exemplo",
		fields: "## Referência de campos",
		actions: "## Ações recomendadas no backend",
		receivers: "## Exemplos de implementação do receptor",
		test: "## Testar este evento",
		related: "## Recursos relacionados",
	},
	ko: {
		whyAndWhen: "## 발생 원인 및 시점",
		edgeCases: "### 예외 사례 및 운영 참고사항",
		lifecycle: "## 이벤트 수명 주기",
		preceding: "**일반적인 선행 이벤트:**",
		next: "**가능한 후속 이벤트:**",
		delivery: "## 전달, 서명 및 재시도 계약",
		headers: "## 샘플 HTTP 헤더",
		payload: "## 샘플 JSON 페이로드",
		fields: "## 필드 레퍼런스",
		actions: "## 권장 백엔드 처리 작업",
		receivers: "## 수신 핸들러 구현 예제",
		test: "## 이 이벤트 테스트",
		related: "## 관련 리소스",
	},
	ja: {
		whyAndWhen: "## 発火理由とタイミング",
		edgeCases: "### エッジケースと運用上の注意",
		lifecycle: "## イベントライフサイクル",
		preceding: "**一般的な先行イベント:**",
		next: "**考えられる後続イベント:**",
		delivery: "## 配信・署名・リトライ仕様",
		headers: "## サンプル HTTP ヘッダー",
		payload: "## サンプル JSON ペイロード",
		fields: "## フィールドリファレンス",
		actions: "## 推奨されるバックエンド処理",
		receivers: "## 受信ハンドラー実装例",
		test: "## このイベントをテスト",
		related: "## 関連リソース",
	},
	zh: {
		whyAndWhen: "## 触发原因与时机",
		edgeCases: "### 边界情况与运维说明",
		lifecycle: "## 事件生命周期",
		preceding: "**典型前置事件：**",
		next: "**可能的后续事件：**",
		delivery: "## 投递、签名与重试契约",
		headers: "## 示例 HTTP 请求头",
		payload: "## 示例 JSON 载荷",
		fields: "## 字段参考",
		actions: "## 推荐后端处理动作",
		receivers: "## 接收端实现示例",
		test: "## 测试此事件",
		related: "## 相关资源",
	},
};

const DELIVERY_LABELS = {
	en: {
		tableHeader: "| Property | Specification |",
		pipeline: "Pipeline",
		domain: "Domain",
		methodEnvelope: "HTTP Method & Envelope",
		flowPrefixed: "Flow-Prefixed",
		flowPrefixedYes: "Yes (`${projectFlow.type}_${suffix}`, typically `onboarding_`)",
		flowPrefixedNo: "No (exact product event name)",
		signing: "Signature Verification",
		idempotency: "Idempotency Key",
		retryPolicy: "Retry Policy",
		timeout: "Default Timeout",
		terminal: "Terminal Event",
		retentionPurge: "Ephemeral Retention Purge",
		retentionPurgeYes: "Yes (persist required PII immediately)",
		redacted: "Redacted Fields",
		patterns: "Matching `events` Patterns",
		fieldTableHeader: "| Field Path | Type | Required | Description |",
		yes: "Yes",
		no: "No",
		none: "None",
	},
	es: {
		tableHeader: "| Propiedad | Especificación |",
		pipeline: "Pipeline",
		domain: "Dominio",
		methodEnvelope: "Método HTTP y sobre",
		flowPrefixed: "Prefijo por flujo",
		flowPrefixedYes: "Sí (`${projectFlow.type}_${suffix}`, normalmente `onboarding_`)",
		flowPrefixedNo: "No (nombre exacto de producto)",
		signing: "Firma de seguridad",
		idempotency: "Clave de idempotencia",
		retryPolicy: "Política de reintentos",
		timeout: "Timeout predeterminado",
		terminal: "Evento terminal",
		retentionPurge: "Purga efímera de retención",
		retentionPurgeYes: "Sí (persiste PII antes de la purga)",
		redacted: "Campos redactados",
		patterns: "Patrones de suscripción (`events`)",
		fieldTableHeader: "| Ruta del campo | Tipo | Obligatorio | Descripción |",
		yes: "Sí",
		no: "No",
		none: "Ninguno",
	},
	fr: {
		tableHeader: "| Propriété | Spécification |",
		pipeline: "Pipeline",
		domain: "Domaine",
		methodEnvelope: "Méthode HTTP et enveloppe",
		flowPrefixed: "Préfixé par flux",
		flowPrefixedYes: "Oui (`${projectFlow.type}_${suffix}`, généralement `onboarding_`)",
		flowPrefixedNo: "Non (nom d'événement produit exact)",
		signing: "Vérification de signature",
		idempotency: "Clé d'idempotence",
		retryPolicy: "Politique de tentatives",
		timeout: "Délai par défaut",
		terminal: "Événement terminal",
		retentionPurge: "Purge de rétention éphémère",
		retentionPurgeYes: "Oui (persistez immédiatement les données PII requises)",
		redacted: "Champs masqués",
		patterns: "Motifs `events` compatibles",
		fieldTableHeader: "| Chemin du champ | Type | Obligatoire | Description |",
		yes: "Oui",
		no: "Non",
		none: "Aucun",
	},
	pt: {
		tableHeader: "| Propriedade | Especificação |",
		pipeline: "Pipeline",
		domain: "Domínio",
		methodEnvelope: "Método HTTP e envelope",
		flowPrefixed: "Prefixado por fluxo",
		flowPrefixedYes: "Sim (`${projectFlow.type}_${suffix}`, normalmente `onboarding_`)",
		flowPrefixedNo: "Não (nome exato do evento de produto)",
		signing: "Verificação de assinatura",
		idempotency: "Chave de idempotência",
		retryPolicy: "Política de tentativas",
		timeout: "Timeout padrão",
		terminal: "Evento terminal",
		retentionPurge: "Expurgo efêmero de retenção",
		retentionPurgeYes: "Sim (persista os dados PII necessários imediatamente)",
		redacted: "Campos ocultados",
		patterns: "Padrões `events` compatíveis",
		fieldTableHeader: "| Caminho do campo | Tipo | Obrigatório | Descrição |",
		yes: "Sim",
		no: "Não",
		none: "Nenhum",
	},
	ko: {
		tableHeader: "| 속성 | 사양 |",
		pipeline: "파이프라인",
		domain: "도메인",
		methodEnvelope: "HTTP 메서드 및 봉투 구조",
		flowPrefixed: "플로우 접두사",
		flowPrefixedYes: "예 (`${projectFlow.type}_${suffix}`, 일반적으로 `onboarding_`)",
		flowPrefixedNo: "아니오 (정확한 제품 이벤트 이름)",
		signing: "서명 검증",
		idempotency: "멱등성 키",
		retryPolicy: "재시도 정책",
		timeout: "기본 타임아웃",
		terminal: "종료 이벤트",
		retentionPurge: "임시 보관 삭제",
		retentionPurgeYes: "예 (필요한 PII를 즉시 저장하세요)",
		redacted: "마스킹 필드",
		patterns: "일치하는 `events` 구독 패턴",
		fieldTableHeader: "| 필드 경로 | 타입 | 필수 | 설명 |",
		yes: "예",
		no: "아니오",
		none: "없음",
	},
	ja: {
		tableHeader: "| 項目 | 仕様 |",
		pipeline: "パイプライン",
		domain: "ドメイン",
		methodEnvelope: "HTTP メソッドとエンベロープ",
		flowPrefixed: "フロー接頭辞",
		flowPrefixedYes: "はい（`${projectFlow.type}_${suffix}`、通常は `onboarding_`）",
		flowPrefixedNo: "いいえ（製品固有のイベント名）",
		signing: "署名検証",
		idempotency: "冪等性キー",
		retryPolicy: "リトライポリシー",
		timeout: "デフォルトタイムアウト",
		terminal: "終端イベント",
		retentionPurge: "一時保持パージ",
		retentionPurgeYes: "はい（必要な PII を直ちに永続化してください）",
		redacted: "マスク対象フィールド",
		patterns: "一致する `events` サブスクリプションパターン",
		fieldTableHeader: "| フィールドパス | 型 | 必須 | 説明 |",
		yes: "はい",
		no: "いいえ",
		none: "なし",
	},
	zh: {
		tableHeader: "| 属性 | 规范 |",
		pipeline: "通道",
		domain: "业务域",
		methodEnvelope: "HTTP 方法与信封结构",
		flowPrefixed: "流程前缀",
		flowPrefixedYes: "是（`${projectFlow.type}_${suffix}`，通常为 `onboarding_`）",
		flowPrefixedNo: "否（产品级精确事件名）",
		signing: "签名校验",
		idempotency: "幂等键",
		retryPolicy: "重试策略",
		timeout: "默认超时",
		terminal: "终态事件",
		retentionPurge: "临时数据清理",
		retentionPurgeYes: "是（请立即持久化所需的 PII 数据）",
		redacted: "脱敏字段",
		patterns: "匹配的 `events` 订阅模式",
		fieldTableHeader: "| 字段路径 | 类型 | 必填 | 说明 |",
		yes: "是",
		no: "否",
		none: "无",
	},
};

const SUB_NOTES = {
	en: {
		testIntro: (ep) => `Dispatch a signed test delivery using \`${ep}\`:`,
		mcpNote: (fullType) =>
			`> **AI Agents / MCP**: Inspect this contract at zero cost with \`verifik_describe_webhook_event(eventType="${fullType}")\` and send a live signed probe with \`verifik_test_webhook\`.`,
		useRedis: "Use Redis or DB in production",
		ackAsync: "Acknowledge within 5s and process asynchronously",
		verifySmartReport: "Verify via GET /v2/smart-reports/{id} with your JWT before irreversible actions",
	},
	es: {
		testIntro: (ep) => `Envía una entrega de prueba firmada usando \`${ep}\`:`,
		mcpNote: (fullType) =>
			`> **Agentes IA / MCP**: Puedes inspeccionar este contrato sin costo con \`verifik_describe_webhook_event(eventType="${fullType}")\` y disparar una prueba en vivo con \`verifik_test_webhook\`.`,
		useRedis: "Usa Redis o BD en producción",
		ackAsync: "Responde 200 OK en menos de 5s y procesa en segundo plano",
		verifySmartReport: "Valida contra GET /v2/smart-reports/{id} con tu JWT antes de acciones irreversibles",
	},
	fr: {
		testIntro: (ep) => `Envoyez une livraison de test signée via \`${ep}\` :`,
		mcpNote: (fullType) =>
			`> **Agents IA / MCP** : Inspectez ce contrat sans coût avec \`verifik_describe_webhook_event(eventType="${fullType}")\` et envoyez un test signé en direct avec \`verifik_test_webhook\`.`,
		useRedis: "Utilisez Redis ou une base de données en production",
		ackAsync: "Répondez 200 OK en moins de 5 s et traitez de manière asynchrone",
		verifySmartReport: "Vérifiez via GET /v2/smart-reports/{id} avec votre JWT avant toute action irréversible",
	},
	pt: {
		testIntro: (ep) => `Envie uma entrega de teste assinada usando \`${ep}\`:`,
		mcpNote: (fullType) =>
			`> **Agentes de IA / MCP**: Inspecione este contrato sem custo com \`verifik_describe_webhook_event(eventType="${fullType}")\` e envie um teste assinado ao vivo com \`verifik_test_webhook\`.`,
		useRedis: "Use Redis ou banco de dados em produção",
		ackAsync: "Responda 200 OK em menos de 5s e processe de forma assíncrona",
		verifySmartReport: "Valide via GET /v2/smart-reports/{id} com seu JWT antes de ações irreversíveis",
	},
	ko: {
		testIntro: (ep) => `\`${ep}\` 엔드포인트로 서명된 테스트 이벤트를 전송하세요:`,
		mcpNote: (fullType) =>
			`> **AI 에이전트 / MCP**: \`verifik_describe_webhook_event(eventType="${fullType}")\`로 비용 없이 이 계약을 확인하고, \`verifik_test_webhook\`으로 실시간 서명 테스트를 전송할 수 있습니다.`,
		useRedis: "프로덕션에서는 Redis 또는 DB를 사용하세요",
		ackAsync: "5초 이내에 200 OK로 응답하고 비동기 처리하세요",
		verifySmartReport: "되돌릴 수 없는 작업 전에 JWT로 GET /v2/smart-reports/{id}를 검증하세요",
	},
	ja: {
		testIntro: (ep) => `\`${ep}\` を使用して署名付きテスト配信を送信します:`,
		mcpNote: (fullType) =>
			`> **AI エージェント / MCP**: \`verifik_describe_webhook_event(eventType="${fullType}")\` でこの仕様を無料で確認し、\`verifik_test_webhook\` で署名付きライブテストを送信できます。`,
		useRedis: "本番環境では Redis または DB を使用してください",
		ackAsync: "5 秒以内に 200 OK を返し、非同期で処理してください",
		verifySmartReport: "不可逆な処理の前に JWT で GET /v2/smart-reports/{id} を検証してください",
	},
	zh: {
		testIntro: (ep) => `使用 \`${ep}\` 发送一条已签名的测试投递：`,
		mcpNote: (fullType) =>
			`> **AI 智能体 / MCP**：可通过 \`verifik_describe_webhook_event(eventType="${fullType}")\` 免费查看此事件契约，并通过 \`verifik_test_webhook\` 发送实时签名测试探测。`,
		useRedis: "生产环境请使用 Redis 或数据库",
		ackAsync: "请在 5 秒内返回 200 OK 并异步处理",
		verifySmartReport: "执行不可逆操作前，请先使用 JWT 调用 GET /v2/smart-reports/{id} 校验",
	},
};

const RELATED_LABELS = {
	en: {
		supportedEvents: "Supported Events (Interactive Explorer)",
		jsonCatalog: "Machine-Readable JSON Catalog",
	},
	es: {
		supportedEvents: "Eventos soportados (explorador interactivo)",
		jsonCatalog: "Catálogo JSON legible por máquina",
	},
	fr: {
		supportedEvents: "Événements pris en charge (explorateur interactif)",
		jsonCatalog: "Catalogue JSON lisible par machine",
	},
	pt: {
		supportedEvents: "Eventos suportados (explorador interativo)",
		jsonCatalog: "Catálogo JSON legível por máquina",
	},
	ko: {
		supportedEvents: "지원되는 이벤트 (대화형 탐색기)",
		jsonCatalog: "기계 판독 가능 JSON 카탈로그",
	},
	ja: {
		supportedEvents: "対応イベント一覧（インタラクティブエクスプローラー）",
		jsonCatalog: "機械可読 JSON カタログ",
	},
	zh: {
		supportedEvents: "支持的事件（交互式浏览器）",
		jsonCatalog: "机器可读 JSON 目录",
	},
};

// Strict confidentiality guard: zero upstream provider/vendor or third-party biometric container names
const RESTRICTED_PATTERNS = [
	/\bmailgun\b/i,
	/\bdidit\b/i,
	/\bfacetec\b/i,
	/\bidrnd\b/i,
	/\boz\s*forensics\b/i,
	/\bonfido\b/i,
	/\bsumsub\b/i,
	/\bveriff\b/i,
	/\bmetamap\b/i,
	/\bmati\b/i,
	/\binspectia\b/i,
	/\btusdatos\b/i,
	/\btruora\b/i,
	/\bregula\b/i,
	/\bneurotechnology\b/i,
	/\bluxand\b/i,
	/\btwill?io\b/i,
	/\bsendgrid\b/i,
	/\bscraper\b/i,
	/\bpuppeteer\b/i,
];

function pickText(obj, locale) {
	if (!obj || typeof obj !== "object") return String(obj ?? "");
	return obj[locale] || obj.en || "";
}

function pickList(obj, locale) {
	if (!obj || typeof obj !== "object") return [];
	return obj[locale] || obj.en || [];
}

function escapeMdxProse(text) {
	const raw = String(text ?? "");
	// Preserve backtick code spans untouched while escaping bare <, >, {, } outside code spans
	const parts = raw.split(/(`[^`]*`)/g);
	return parts
		.map((part, idx) => {
			if (idx % 2 === 1) return part;
			return part
				.replace(/\\/g, "\\\\")
				.replace(/\{/g, "\\{")
				.replace(/\}/g, "\\}")
				.replace(/</g, "&lt;")
				.replace(/>/g, "&gt;");
		})
		.join("");
}

function escapeTableCell(text) {
	const collapsed = String(text ?? "")
		.replace(/\r?\n/g, " ")
		.trim();
	return escapeMdxProse(collapsed).replace(/\|/g, "\\|");
}

function yamlQuote(str) {
	return JSON.stringify(String(str ?? ""));
}

function formatHttpHeaders(headers) {
	return Object.entries(headers || {})
		.map(([k, v]) => `${k}: ${v}`)
		.join("\n");
}

function buildReceiverSnippets(event, locale) {
	const notes = SUB_NOTES[locale] || SUB_NOTES.en;
	const evType = event.fullType;

	if (event.pipeline === "reports_b2c_v3") {
		const node = `import crypto from 'node:crypto';
import express from 'express';

const app = express();
app.use(express.json({ limit: '1mb' }));

const WEBHOOK_SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET;
const seenEventIds = new Set(); // ${notes.useRedis}

function canonicalJson(value) {
  if (Array.isArray(value)) return \`[\${value.map((v) => (v === undefined ? 'null' : canonicalJson(v))).join(',')}]\`;
  if (value && typeof value === 'object') {
    const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
    return \`{\${keys.map((k) => \`\${JSON.stringify(k)}:\${canonicalJson(value[k])}\`).join(',')}}\`;
  }
  return JSON.stringify(value ?? null);
}

function verifySignature(payload, headers, secret) {
  const ts = Number(headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(canonicalJson(payload), 'utf8').digest('hex');
  return [headers['x-signature-v2'], headers['x-signature-v2-previous']].filter(Boolean).some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(sig).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

app.post('/webhooks/verifik-reports-b2c', (req, res) => {
  if (!verifySignature(req.body, req.headers, WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  if (seenEventIds.has(req.body.event_id)) {
    return res.status(200).json({ received: true, duplicate: true });
  }
  seenEventIds.add(req.body.event_id);

  if (req.body.webhook_type === '${evType}') {
    console.log('Handled ${evType}:', req.body.order_id || req.body.pack_order_id, req.body.status);
  }
  return res.status(200).json({ received: true });
});`;

		const nextjs = `import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET ?? '';

function canonicalJson(v: unknown): string {
  if (Array.isArray(v)) return \`[\${v.map((x) => (x === undefined ? 'null' : canonicalJson(x))).join(',')}]\`;
  if (v && typeof v === 'object') {
    const rec = v as Record<string, unknown>;
    const keys = Object.keys(rec).filter((k) => rec[k] !== undefined).sort();
    return \`{\${keys.map((k) => \`\${JSON.stringify(k)}:\${canonicalJson(rec[k])}\`).join(',')}}\`;
  }
  return JSON.stringify(v ?? null);
}

export async function POST(req: NextRequest) {
  const payload = await req.json();
  const ts = Number(req.headers.get('x-timestamp'));
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Expired timestamp' }, { status: 401 });
  }
  const expected = crypto.createHmac('sha256', SECRET).update(canonicalJson(payload), 'utf8').digest('hex');
  const sigs = [req.headers.get('x-signature-v2'), req.headers.get('x-signature-v2-previous')].filter(Boolean) as string[];
  const valid = sigs.some((sig) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(sig.trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
  if (!valid) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });

  if (payload.webhook_type === '${evType}') {
    console.log('${evType}', payload.event_id, payload.order_id || payload.pack_order_id);
  }
  return NextResponse.json({ received: true });
}`;

		const python = `import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_REPORTS_B2C_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()


@app.post("/webhooks/verifik-reports-b2c")
async def handle_reports_b2c(request: Request):
    payload = await request.json()
    ts = int(request.headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Expired timestamp")

    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(SECRET.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()
    candidates = [request.headers.get("x-signature-v2"), request.headers.get("x-signature-v2-previous")]
    if not any(c and hmac.compare_digest(expected, c.strip().lower()) for c in candidates):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event_id = payload.get("event_id")
    if event_id in PROCESSED:
        return {"received": True, "duplicate": True}
    PROCESSED.add(event_id)

    if payload.get("webhook_type") == "${evType}":
        print("Handled ${evType}:", payload.get("order_id") or payload.get("pack_order_id"))
    return {"received": True}`;

		return { node, nextjs, python };
	}

	if (event.pipeline === "smart_access_v3") {
		const node = `import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET;
const seen = new Set(); // ${notes.useRedis}

function verifySignature(rawBody, sigHeader, secret) {
  if (!sigHeader || !secret) return false;
  const parts = Object.fromEntries(sigHeader.split(',').map((s) => s.trim().split('=')));
  const ts = Number(parts.t);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(\`\${ts}.\${rawBody}\`, 'utf8').digest('hex');
  const a = Buffer.from(parts.v1 || '', 'hex');
  const b = Buffer.from(expected, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.post('/webhooks/verifik-auth', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  if (!verifySignature(rawBody, req.headers['x-verifik-signature'], SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  const deliveryId = req.headers['x-verifik-delivery'];
  if (deliveryId && seen.has(deliveryId)) return res.status(200).json({ received: true, duplicate: true });
  if (deliveryId) seen.add(deliveryId);

  const evt = JSON.parse(rawBody);
  if (evt.type === '${evType}') {
    console.log('Handled ${evType}:', evt.id, evt.data);
  }
  return res.status(200).json({ received: true });
});`;

		const nextjs = `import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET ?? '';

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const sigHeader = req.headers.get('x-verifik-signature') ?? '';
  const parts = Object.fromEntries(sigHeader.split(',').map((s) => s.trim().split('=')));
  const ts = Number(parts.t);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Invalid timestamp' }, { status: 401 });
  }
  const expected = crypto.createHmac('sha256', SECRET).update(\`\${ts}.\${rawBody}\`, 'utf8').digest('hex');
  const a = Buffer.from(parts.v1 || '', 'hex');
  const b = Buffer.from(expected, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const evt = JSON.parse(rawBody);
  if (evt.type === '${evType}') {
    console.log('${evType}', evt.id, evt.data);
  }
  return NextResponse.json({ received: true });
}`;

		const python = `import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_SMARTACCESS_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()


@app.post("/webhooks/verifik-auth")
async def handle_auth_webhook(request: Request):
    raw_body = await request.body()
    sig_header = request.headers.get("x-verifik-signature", "")
    parts = dict(seg.strip().split("=", 1) for seg in sig_header.split(",") if "=" in seg)
    ts = int(parts.get("t", "0"))
    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Expired timestamp")

    expected = hmac.new(SECRET.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, parts.get("v1", "")):
        raise HTTPException(status_code=401, detail="Invalid signature")

    delivery_id = request.headers.get("x-verifik-delivery")
    if delivery_id and delivery_id in PROCESSED:
        return {"received": True, "duplicate": True}
    if delivery_id:
        PROCESSED.add(delivery_id)

    evt = json.loads(raw_body.decode("utf-8"))
    if evt.get("type") == "${evType}":
        print("Handled ${evType}:", evt.get("id"), evt.get("data"))
    return {"received": True}`;

		return { node, nextjs, python };
	}

	// Core Platform /v2/webhooks (including SmartReports note)
	const isSmartReports = event.domain === "smart_reports";
	const node = isSmartReports
		? `import express from 'express';

const app = express();
app.use(express.json({ limit: '2mb' }));
const seen = new Set(); // ${notes.useRedis}

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object } = req.body ?? {};
  const key = \`\${type}:\${object?.reportId || object?.batchId}:\${object?.status || ''}\`;
  if (seen.has(key)) return res.status(200).json({ received: true, duplicate: true });
  seen.add(key);

  // ${notes.ackAsync}
  res.status(200).json({ received: true });

  if (type === '${evType}') {
    setImmediate(() => {
      console.log('Handled ${evType}:', object?.reportId || object?.batchId, object?.status);
    });
  }
});`
		: `import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set(); // ${notes.useRedis}

function verifySignature(rawBody, header, secret) {
  if (!header || !secret) return false;
  let ts = NaN;
  const sigs = [];
  for (const seg of header.split(',')) {
    const [k, v] = seg.trim().split('=');
    if (k === 't') ts = Number(v);
    if (k === 'v1' && v) sigs.push(v);
  }
  if (!Number.isFinite(ts) || !sigs.length || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = Buffer.from(crypto.createHmac('sha256', secret).update(\`\${ts}.\${rawBody}\`, 'utf8').digest('hex'), 'utf8');
  return sigs.some((sig) => {
    const buf = Buffer.from(sig, 'utf8');
    return buf.length === expected.length && crypto.timingSafeEqual(buf, expected);
  });
}

app.post('/webhooks/verifik', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  if (!verifySignature(rawBody, req.headers['x-verifik-signature'], SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  const eventId = req.headers['x-verifik-event-id'];
  if (eventId && seen.has(eventId)) return res.status(200).json({ received: true, duplicate: true });
  if (eventId) seen.add(eventId);

  const { type, object } = JSON.parse(rawBody);
  res.status(200).json({ received: true });

  if (type === '${evType}') {
    console.log('Handled ${evType}:', object?._id || object?.alertId);
  }
});`;

	const nextjs = isSmartReports
		? `import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { type, object } = await req.json();
  if (type === '${evType}') {
    // ${notes.verifySmartReport}
    console.log('${evType}', object?.reportId || object?.batchId, object?.status);
  }
  return NextResponse.json({ received: true });
}`
		: `import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_WEBHOOK_SECRET ?? '';

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const header = req.headers.get('x-verifik-signature') ?? '';
  let ts = NaN;
  const v1: string[] = [];
  for (const seg of header.split(',')) {
    const [k, v] = seg.trim().split('=');
    if (k === 't') ts = Number(v);
    if (k === 'v1' && v) v1.push(v);
  }
  if (!Number.isFinite(ts) || !v1.length || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }
  const expected = Buffer.from(crypto.createHmac('sha256', SECRET).update(\`\${ts}.\${rawBody}\`, 'utf8').digest('hex'), 'utf8');
  const ok = v1.some((sig) => {
    const b = Buffer.from(sig, 'utf8');
    return b.length === expected.length && crypto.timingSafeEqual(b, expected);
  });
  if (!ok) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });

  const { type, object } = JSON.parse(rawBody);
  if (type === '${evType}') {
    console.log('${evType}', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId);
  }
  return NextResponse.json({ received: true });
}`;

	const python = isSmartReports
		? `from fastapi import BackgroundTasks, FastAPI, Request

app = FastAPI()


def process_event(obj: dict):
    print("Handled ${evType}:", obj.get("reportId") or obj.get("batchId"), obj.get("status"))


@app.post("/webhooks/verifik-reports")
async def handle_reports(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    if payload.get("type") == "${evType}":
        background_tasks.add_task(process_event, payload.get("object", {}))
    return {"received": True}`
		: `import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_WEBHOOK_SECRET"]
PROCESSED: set[str] = set()


@app.post("/webhooks/verifik")
async def handle_verifik(request: Request):
    raw_body = await request.body()
    header = request.headers.get("x-verifik-signature", "")
    ts = None
    sigs = []
    for part in header.split(","):
        if "=" not in part:
            continue
        k, v = part.strip().split("=", 1)
        if k == "t" and v.isdigit():
            ts = int(v)
        elif k == "v1" and v:
            sigs.append(v)
    if ts is None or not sigs or abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Invalid signature")

    expected = hmac.new(SECRET.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not any(hmac.compare_digest(expected, s) for s in sigs):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event_id = request.headers.get("x-verifik-event-id")
    if event_id and event_id in PROCESSED:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    if payload.get("type") == "${evType}":
        obj = payload.get("object", {})
        print("Handled ${evType}:", obj.get("_id") or obj.get("alertId"))
    return {"received": True}`;

	return { node, nextjs, python };
}

function buildTestCurl(event) {
	if (event.pipeline === "reports_b2c_v3") {
		return `curl -X POST "https://api.verifik.co/v3/reports-b2c/webhooks/<WEBHOOK_ID>/test" \\
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \\
  -H "Content-Type: application/json"`;
	}
	if (event.pipeline === "smart_access_v3") {
		return `curl -X POST "https://api.verifik.co/v3/auth/webhooks/<PROJECT_FLOW_ID>/test" \\
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \\
  -H "Content-Type: application/json"`;
	}
	return `curl -X POST "https://api.verifik.co/v2/webhooks/test" \\
  -H "Authorization: Bearer $VERIFIK_API_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://your-app.example.com/webhooks/verifik",
    "webhookId": "<YOUR_WEBHOOK_ID>",
    "type": "${event.testSampleType || "health_check"}"
  }'`;
}

function renderEventMdx(event, catalog, byId, locale) {
	const cfg = LOCALE_CONFIG[locale];
	const h = SECTION_HEADINGS[locale];
	const d = DELIVERY_LABELS[locale];
	const notes = SUB_NOTES[locale];
	const relLabels = RELATED_LABELS[locale];

	const slug = event[cfg.slugField];
	const pipelineMeta = catalog.pipelines[event.pipeline];
	const pipelineLabel = PIPELINE_LABELS[locale]?.[event.pipeline] || pickText(pipelineMeta.label, locale);
	const pipelineDocsPath = cfg.pipelineDocsPath[event.pipeline] || pickText(pipelineMeta.docsPath, locale);
	const domainLabel = DOMAIN_LABELS[locale]?.[event.domain] || pickText(catalog.domains[event.domain]?.label, locale);

	const titleText = pickText(event.title, locale);
	const summaryText = pickText(event.summary, locale);
	const snippets = buildReceiverSnippets(event, locale);
	const testCurl = buildTestCurl(event);

	const keywords = Array.from(
		new Set([
			"webhook",
			event.fullType,
			event.suffix,
			event.pipeline,
			event.domain,
			...event.fields.slice(0, 6).map((f) => f.path.split(".").pop()).filter(Boolean),
		])
	);

	const precedingLinks = (event.lifecycle?.preceding || [])
		.map((id) => byId.get(id))
		.filter(Boolean)
		.map((ev) => `- [\`${ev.fullType}\`](${cfg.routePrefix}/${ev[cfg.slugField]}) — ${escapeMdxProse(pickText(ev.title, locale))}`);

	const nextLinks = (event.lifecycle?.next || [])
		.map((id) => byId.get(id))
		.filter(Boolean)
		.map((ev) => `- [\`${ev.fullType}\`](${cfg.routePrefix}/${ev[cfg.slugField]}) — ${escapeMdxProse(pickText(ev.title, locale))}`);

	const lines = [
		"---",
		`id: ${slug}`,
		`title: ${yamlQuote(`${event.fullType} — ${titleText}`)}`,
		`sidebar_label: ${yamlQuote(event.fullType)}`,
		`description: ${yamlQuote(summaryText)}`,
		`slug: ${cfg.slugPrefix}/${slug}`,
		"keywords:",
		...keywords.map((kw) => `  - ${yamlQuote(kw)}`),
		"---",
		"",
		'import Tabs from "@theme/Tabs";',
		'import TabItem from "@theme/TabItem";',
		'import { WebhookEventPageHeader } from "@site/src/components/WebhookEventExplorer";',
		"",
		`<WebhookEventPageHeader eventId="${event.id}" locale="${locale}" />`,
		"",
		escapeMdxProse(summaryText),
		"",
		h.whyAndWhen,
		"",
		...pickList(event.whyAndWhen, locale).map((bullet) => `- ${escapeMdxProse(bullet)}`),
		"",
	];

	const edgeCasesList = pickList(event.edgeCases, locale);
	if (edgeCasesList.length) {
		lines.push(
			h.edgeCases,
			"",
			...edgeCasesList.map((note) => `- ${escapeMdxProse(note)}`),
			""
		);
	}

	if (precedingLinks.length || nextLinks.length) {
		lines.push(h.lifecycle, "");
		if (precedingLinks.length) {
			lines.push(h.preceding, "", ...precedingLinks, "");
		}
		if (nextLinks.length) {
			lines.push(h.next, "", ...nextLinks, "");
		}
	}

	const redactedStr = event.howDelivered.redactedFields.length
		? event.howDelivered.redactedFields.map((r) => `\`${r}\``).join(", ")
		: d.none;

	lines.push(
		h.delivery,
		"",
		d.tableHeader,
		"| --- | --- |",
		`| ${d.pipeline} | [${escapeTableCell(pipelineLabel)}](${pipelineDocsPath}) |`,
		`| ${d.domain} | ${escapeTableCell(domainLabel)} |`,
		`| ${d.methodEnvelope} | \`${event.howDelivered.method}\` · \`${event.howDelivered.envelope}\` |`,
		`| ${d.flowPrefixed} | ${event.flowPrefixed ? d.flowPrefixedYes : d.flowPrefixedNo} |`,
		`| ${d.signing} | ${escapeTableCell(pickText(event.howDelivered.signing, locale))} |`,
		`| ${d.idempotency} | \`${event.howDelivered.idempotencyHeader}\` |`,
		`| ${d.retryPolicy} | ${escapeTableCell(pickText(event.howDelivered.retryPolicy, locale))} |`,
		`| ${d.timeout} | \`${event.howDelivered.timeoutDefaultMs} ms\` |`,
		`| ${d.terminal} | ${event.isTerminal ? d.yes : d.no} |`,
		`| ${d.retentionPurge} | ${event.triggersRetentionPurge ? d.retentionPurgeYes : d.no} |`,
		`| ${d.redacted} | ${redactedStr} |`,
		`| ${d.patterns} | ${event.subscriptionPatterns.map((p) => `\`${p}\``).join(", ")} |`,
		"",
		h.headers,
		"",
		"```http",
		formatHttpHeaders(event.sampleHeaders),
		"```",
		"",
		h.payload,
		"",
		"```json",
		JSON.stringify(event.samplePayload, null, 2),
		"```",
		"",
		h.fields,
		"",
		d.fieldTableHeader,
		"| --- | --- | --- | --- |",
		...event.fields.map(
			(field) =>
				`| \`${field.path}\` | \`${field.type}\` | ${field.required ? d.yes : d.no} | ${escapeTableCell(pickText(field.description, locale))} |`
		),
		"",
		h.actions,
		"",
		...pickList(event.recommendedActions, locale).map((action, idx) => `${idx + 1}. ${escapeMdxProse(action)}`),
		"",
		h.receivers,
		"",
		"<Tabs>",
		'  <TabItem value="nodejs" label="Node.js (Express)" default>',
		"",
		"```javascript",
		snippets.node,
		"```",
		"",
		"  </TabItem>",
		'  <TabItem value="nextjs" label="Next.js (App Router)">',
		"",
		"```typescript",
		snippets.nextjs,
		"```",
		"",
		"  </TabItem>",
		'  <TabItem value="python" label="Python (FastAPI)">',
		"",
		"```python",
		snippets.python,
		"```",
		"",
		"  </TabItem>",
		"</Tabs>",
		"",
		h.test,
		"",
		notes.testIntro(pipelineMeta.testEndpoint),
		"",
		"```bash",
		testCurl,
		"```",
		"",
		notes.mcpNote(event.fullType),
		"",
		h.related,
		"",
		`- [${relLabels.supportedEvents}](${cfg.supportedEventsHref})`,
		`- [${pipelineLabel}](${pipelineDocsPath})`,
		`- [${relLabels.jsonCatalog}](/webhooks-events-catalog.json)`,
		"",
	);

	return lines.join("\n");
}

function buildSidebars(catalog) {
	const out = {};

	for (const locale of LOCALES) {
		const cfg = LOCALE_CONFIG[locale];
		const groupsById = new Map(catalog.sidebarGroups.map((g) => [g.id, { ...g, items: [] }]));

		for (const ev of catalog.events) {
			const domainMeta = catalog.domains[ev.domain];
			const group = groupsById.get(domainMeta.sidebarGroup);
			if (!group) continue;
			group.items.push(`${cfg.docIdPrefix}/${ev[cfg.slugField]}`);
		}

		out[locale] = {
			type: "category",
			label: SIDEBAR_TITLE[locale],
			collapsible: true,
			collapsed: true,
			items: catalog.sidebarGroups
				.map((g) => groupsById.get(g.id))
				.filter((g) => g.items.length > 0)
				.map((g) => ({
					type: "category",
					label: SIDEBAR_GROUP_LABELS[locale]?.[g.id] || pickText(g.label, locale),
					collapsible: true,
					collapsed: true,
					items: g.items,
				})),
		};
	}

	return out;
}

function validateCatalog(catalog) {
	const errors = [];
	if (!catalog || !Array.isArray(catalog.events) || catalog.events.length === 0) {
		return ["Catalog is missing non-empty `events` array."];
	}

	const seenIds = new Set();
	const seenSlugsEn = new Set();
	const seenSlugsEs = new Set();
	const byId = new Map();

	for (const ev of catalog.events) {
		if (!ev.id || typeof ev.id !== "string") errors.push("Event missing string `id`.");
		else if (seenIds.has(ev.id)) errors.push(`Duplicate event id: ${ev.id}`);
		else {
			seenIds.add(ev.id);
			byId.set(ev.id, ev);
		}

		if (!ev.slugEn) errors.push(`${ev.id}: missing slugEn`);
		else if (seenSlugsEn.has(ev.slugEn)) errors.push(`Duplicate slugEn: ${ev.slugEn}`);
		else seenSlugsEn.add(ev.slugEn);

		if (!ev.slugEs) errors.push(`${ev.id}: missing slugEs`);
		else if (seenSlugsEs.has(ev.slugEs)) errors.push(`Duplicate slugEs: ${ev.slugEs}`);
		else seenSlugsEs.add(ev.slugEs);

		if (!catalog.pipelines?.[ev.pipeline]) errors.push(`${ev.id}: unknown pipeline "${ev.pipeline}"`);
		if (!catalog.domains?.[ev.domain]) errors.push(`${ev.id}: unknown domain "${ev.domain}"`);

		for (const field of ["title", "summary"]) {
			if (!ev[field]?.en?.trim()) errors.push(`${ev.id}: missing ${field}.en`);
			if (!ev[field]?.es?.trim()) errors.push(`${ev.id}: missing ${field}.es`);
		}
		for (const arrField of ["whyAndWhen", "recommendedActions", "edgeCases"]) {
			if (!Array.isArray(ev[arrField]?.en) || ev[arrField].en.length === 0) errors.push(`${ev.id}: missing ${arrField}.en`);
			if (!Array.isArray(ev[arrField]?.es) || ev[arrField].es.length === 0) errors.push(`${ev.id}: missing ${arrField}.es`);
		}
		if (!ev.samplePayload || typeof ev.samplePayload !== "object") {
			errors.push(`${ev.id}: missing samplePayload object`);
		} else {
			try {
				JSON.stringify(ev.samplePayload);
			} catch (err) {
				errors.push(`${ev.id}: samplePayload not serializable: ${err.message}`);
			}
		}
		if (!Array.isArray(ev.fields) || ev.fields.length === 0) {
			errors.push(`${ev.id}: missing fields[]`);
		}
	}

	// Verify lifecycle references
	for (const ev of catalog.events) {
		for (const ref of [...(ev.lifecycle?.preceding || []), ...(ev.lifecycle?.next || [])]) {
			if (!byId.has(ref)) {
				errors.push(`${ev.id}: broken lifecycle reference "${ref}"`);
			}
		}
	}

	// Strict confidentiality check over entire serialized catalog
	const rawCatalogText = JSON.stringify(catalog);
	for (const re of RESTRICTED_PATTERNS) {
		const m = rawCatalogText.match(re);
		if (m) {
			errors.push(`Confidentiality violation in catalog: matched restricted pattern ${re} ("${m[0]}")`);
		}
	}

	return errors;
}

function writeOrCheck(filePath, content, diffs) {
	if (CHECK_MODE) {
		if (!fs.existsSync(filePath)) {
			diffs.push(`Missing generated file: ${path.relative(ROOT, filePath)}`);
			return;
		}
		const current = fs.readFileSync(filePath, "utf8");
		if (current !== content) {
			diffs.push(`Out-of-date generated file: ${path.relative(ROOT, filePath)}`);
		}
		return;
	}
	fs.mkdirSync(path.dirname(filePath), { recursive: true });
	if (!fs.existsSync(filePath) || fs.readFileSync(filePath, "utf8") !== content) {
		fs.writeFileSync(filePath, content, "utf8");
	}
}

function main() {
	if (!fs.existsSync(CATALOG_PATH)) {
		console.error(`ERROR: Canonical catalog not found at ${CATALOG_PATH}`);
		process.exit(1);
	}

	const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
	const validationErrors = validateCatalog(catalog);
	if (validationErrors.length > 0) {
		console.error("Webhook Event Catalog validation failed:");
		for (const err of validationErrors) console.error(`  - ${err}`);
		process.exit(1);
	}

	const byId = new Map(catalog.events.map((ev) => [ev.id, ev]));
	const diffs = [];

	// 1. Public JSON catalog
	const publicJson = `${JSON.stringify(catalog, null, 2)}\n`;
	writeOrCheck(PUBLIC_CATALOG_PATH, publicJson, diffs);

	// 2. Generated MDX pages across all 7 locales
	for (const locale of LOCALES) {
		const cfg = LOCALE_CONFIG[locale];
		const expectedFiles = new Set();

		for (const ev of catalog.events) {
			const fileName = `${ev[cfg.slugField]}.mdx`;
			expectedFiles.add(fileName);

			const mdx = renderEventMdx(ev, catalog, byId, locale);

			for (const re of RESTRICTED_PATTERNS) {
				if (re.test(mdx)) {
					diffs.push(`Confidentiality leak in ${locale.toUpperCase()} MDX (${fileName}): ${re}`);
				}
			}

			writeOrCheck(path.join(cfg.dir, fileName), mdx, diffs);
		}

		// Clean stale generated MDX files in this locale directory
		if (fs.existsSync(cfg.dir)) {
			for (const entry of fs.readdirSync(cfg.dir)) {
				if (!entry.endsWith(".mdx")) continue;
				if (!expectedFiles.has(entry)) {
					const full = path.join(cfg.dir, entry);
					if (CHECK_MODE) {
						diffs.push(`Stale generated file: ${path.relative(ROOT, full)}`);
					} else {
						fs.unlinkSync(full);
					}
				}
			}
		}
	}

	// 3. Generated sidebar fragments for all 7 locales
	const sidebarJson = `${JSON.stringify(buildSidebars(catalog), null, 2)}\n`;
	writeOrCheck(SIDEBAR_OUT_PATH, sidebarJson, diffs);

	if (CHECK_MODE && diffs.length > 0) {
		console.error(`Webhook event docs --check failed (${diffs.length} issue(s)):`);
		for (const d of diffs.slice(0, 25)) console.error(`  - ${d}`);
		if (diffs.length > 25) console.error(`  ... and ${diffs.length - 25} more`);
		process.exit(1);
	}

	const byPipeline = {};
	for (const ev of catalog.events) {
		byPipeline[ev.pipeline] = (byPipeline[ev.pipeline] || 0) + 1;
	}
	console.log(
		`[webhook-events] ${CHECK_MODE ? "CHECK PASSED" : "GENERATED"}: ${catalog.events.length} events ` +
			`(${Object.entries(byPipeline)
				.map(([k, v]) => `${k}=${v}`)
				.join(", ")}), ${catalog.events.length * LOCALES.length} MDX pages across ${LOCALES.length} locales (${LOCALES.join(", ")}).`
	);
}

main();
