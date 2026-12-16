import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { Highlight, themes } from "prism-react-renderer";
import {
	ArrowLeft,
	ArrowRight,
	Check,
	ChevronRight,
	Copy,
	ExternalLink,
	Search,
	Sparkles,
	X,
} from "lucide-react";
import catalog from "@site/src/data/webhook-events-catalog.json";
import styles from "./styles.module.css";

const EVENTS_BY_ID = new Map(catalog.events.map((ev) => [ev.id, ev]));

const SUPPORTED_LOCALES = new Set(["en", "es", "fr", "pt", "ko", "ja", "zh"]);

function normalizeLocale(locale) {
	return SUPPORTED_LOCALES.has(locale) ? locale : "en";
}

function pickText(obj, locale) {
	if (!obj || typeof obj !== "object") return String(obj ?? "");
	return obj[locale] || obj.en || "";
}

function pickList(obj, locale) {
	if (!obj || typeof obj !== "object") return [];
	return obj[locale] || obj.en || [];
}

const PIPELINE_LABELS = {
	en: {
		core_v2: { label: "Core Platform (/v2/webhooks)", short: "Core v2" },
		reports_b2c_v3: { label: "Reports B2C (/v3/reports-b2c/webhooks)", short: "Reports B2C" },
		smart_access_v3: { label: "SmartAccess Auth (/v3/auth/webhooks)", short: "SmartAccess v3" },
	},
	es: {
		core_v2: { label: "Plataforma Core (/v2/webhooks)", short: "Core v2" },
		reports_b2c_v3: { label: "Reports B2C (/v3/reports-b2c/webhooks)", short: "Reports B2C" },
		smart_access_v3: { label: "SmartAccess Auth (/v3/auth/webhooks)", short: "SmartAccess v3" },
	},
	fr: {
		core_v2: { label: "Plateforme Core (/v2/webhooks)", short: "Core v2" },
		reports_b2c_v3: { label: "Reports B2C (/v3/reports-b2c/webhooks)", short: "Reports B2C" },
		smart_access_v3: { label: "SmartAccess Auth (/v3/auth/webhooks)", short: "SmartAccess v3" },
	},
	pt: {
		core_v2: { label: "Plataforma Core (/v2/webhooks)", short: "Core v2" },
		reports_b2c_v3: { label: "Reports B2C (/v3/reports-b2c/webhooks)", short: "Reports B2C" },
		smart_access_v3: { label: "SmartAccess Auth (/v3/auth/webhooks)", short: "SmartAccess v3" },
	},
	ko: {
		core_v2: { label: "코어 플랫폼 (/v2/webhooks)", short: "Core v2" },
		reports_b2c_v3: { label: "Reports B2C (/v3/reports-b2c/webhooks)", short: "Reports B2C" },
		smart_access_v3: { label: "SmartAccess 인증 (/v3/auth/webhooks)", short: "SmartAccess v3" },
	},
	ja: {
		core_v2: { label: "コアプラットフォーム (/v2/webhooks)", short: "Core v2" },
		reports_b2c_v3: { label: "Reports B2C (/v3/reports-b2c/webhooks)", short: "Reports B2C" },
		smart_access_v3: { label: "SmartAccess 認証 (/v3/auth/webhooks)", short: "SmartAccess v3" },
	},
	zh: {
		core_v2: { label: "核心平台 (/v2/webhooks)", short: "Core v2" },
		reports_b2c_v3: { label: "Reports B2C (/v3/reports-b2c/webhooks)", short: "Reports B2C" },
		smart_access_v3: { label: "SmartAccess 认证 (/v3/auth/webhooks)", short: "SmartAccess v3" },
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

const SEVERITY_LABELS = {
	en: { info: "Info", success: "Success", warning: "Action / Alert", failure: "Failure" },
	es: { info: "Info", success: "Éxito", warning: "Alerta / Acción", failure: "Fallo" },
	fr: { info: "Info", success: "Succès", warning: "Action / Alerte", failure: "Échec" },
	pt: { info: "Info", success: "Sucesso", warning: "Ação / Alerta", failure: "Falha" },
	ko: { info: "정보", success: "성공", warning: "조치 / 알림", failure: "실패" },
	ja: { info: "情報", success: "成功", warning: "要対応 / アラート", failure: "失敗" },
	zh: { info: "信息", success: "成功", warning: "告警 / 待处理", failure: "失败" },
};

function getPipelineLabel(pipelineId, locale, short = false) {
	const loc = normalizeLocale(locale);
	const entry = PIPELINE_LABELS[loc]?.[pipelineId] || PIPELINE_LABELS.en[pipelineId];
	if (entry) return short ? entry.short : entry.label;
	const meta = catalog.pipelines[pipelineId];
	return short ? pickText(meta?.shortLabel, loc) || pipelineId : pickText(meta?.label, loc) || pipelineId;
}

function getDomainLabel(domainId, locale) {
	const loc = normalizeLocale(locale);
	return DOMAIN_LABELS[loc]?.[domainId] || pickText(catalog.domains[domainId]?.label, loc) || domainId;
}

const COPY = {
	en: {
		searchPlaceholder: "Search by event name, suffix, summary, or payload field (e.g. documentLiveness, zelfKey, compareResult)…",
		allPipelines: "All Pipelines",
		allDomains: "All domains",
		terminalOnly: "Terminal only",
		clearFilters: "Clear filters",
		showingCount: (n, total) => `${n} of ${total} events`,
		colStep: "#",
		colEvent: "Event Type",
		colSummary: "When It Fires",
		colMeta: "Attributes",
		colAction: "Details",
		inspect: "Inspect",
		noMatches: "No webhook events match your current filters.",
		prev: "Prev",
		next: "Next",
		close: "Close event inspector",
		copy: "Copy",
		copyType: "Copy event type",
		copied: "Copied",
		copyForAi: "Copy for AI",
		copiedAi: "Copied Markdown for AI",
		openFullPage: "Open full page",
		whyAndWhen: "Why & When It Fires",
		edgeCases: "Edge Cases & Notes",
		lifecycle: "Event Lifecycle",
		preceding: "Preceding",
		current: "Current",
		possibleNext: "Next",
		howDelivered: "How It's Delivered",
		methodEnvelope: "Method & Envelope",
		signing: "Signature Verification",
		idempotency: "Idempotency Key",
		retries: "Retry Schedule",
		timeout: "Default Timeout",
		retentionPurge: "Ephemeral Purge",
		redacted: "Redacted Fields",
		patterns: "Matching `events` Patterns",
		yes: "Yes",
		no: "No",
		none: "None",
		payloadAndHeaders: "Exact Payload & Headers",
		tabPayload: "JSON Payload",
		tabHeaders: "HTTP Headers",
		fieldReference: "Field-by-Field Reference",
		colPath: "Field Path",
		colType: "Type",
		colRequired: "Req",
		colDesc: "Description",
		recommendedActions: "Recommended Backend Actions",
		receiverSnippets: "Receiver Handler Snippets",
		testEvent: "Test This Event",
		copyCurl: "Copy cURL",
		copyMcp: "Copy MCP Prompt",
		terminalBadge: "Terminal",
		purgeBadge: "Retention purge",
		signedBadge: "Signed HMAC",
		allEventsLink: "All Supported Events",
		tableAria: "Webhook events reference table",
		pipelineFilterAria: "Pipeline filter",
	},
	es: {
		searchPlaceholder: "Buscar por evento, sufijo, resumen o campo del payload (ej. documentLiveness, zelfKey, compareResult)…",
		allPipelines: "Todos los Pipelines",
		allDomains: "Todos los dominios",
		terminalOnly: "Solo terminales",
		clearFilters: "Limpiar filtros",
		showingCount: (n, total) => `${n} de ${total} eventos`,
		colStep: "#",
		colEvent: "Tipo de Evento",
		colSummary: "Cuándo se dispara",
		colMeta: "Atributos",
		colAction: "Detalle",
		inspect: "Inspeccionar",
		noMatches: "Ningún evento webhook coincide con los filtros actuales.",
		prev: "Anterior",
		next: "Siguiente",
		close: "Cerrar inspector de eventos",
		copy: "Copiar",
		copyType: "Copiar tipo de evento",
		copied: "Copiado",
		copyForAi: "Copiar para IA",
		copiedAi: "Markdown copiado para IA",
		openFullPage: "Abrir página completa",
		whyAndWhen: "Por qué y cuándo se dispara",
		edgeCases: "Casos borde y notas",
		lifecycle: "Ciclo de vida del evento",
		preceding: "Previos",
		current: "Actual",
		possibleNext: "Siguientes",
		howDelivered: "Cómo se entrega",
		methodEnvelope: "Método y sobre",
		signing: "Verificación de firma",
		idempotency: "Clave de idempotencia",
		retries: "Calendario de reintentos",
		timeout: "Timeout predeterminado",
		retentionPurge: "Purga efímera",
		redacted: "Campos redactados",
		patterns: "Patrones `events` compatibles",
		yes: "Sí",
		no: "No",
		none: "Ninguno",
		payloadAndHeaders: "Payload exacto y encabezados",
		tabPayload: "Payload JSON",
		tabHeaders: "Encabezados HTTP",
		fieldReference: "Referencia campo por campo",
		colPath: "Ruta del campo",
		colType: "Tipo",
		colRequired: "Oblig.",
		colDesc: "Descripción",
		recommendedActions: "Acciones recomendadas en tu backend",
		receiverSnippets: "Ejemplos de receptor",
		testEvent: "Probar este evento",
		copyCurl: "Copiar cURL",
		copyMcp: "Copiar prompt MCP",
		terminalBadge: "Terminal",
		purgeBadge: "Purga retención",
		signedBadge: "Firmado HMAC",
		allEventsLink: "Todos los eventos soportados",
		tableAria: "Tabla de referencia de eventos webhook",
		pipelineFilterAria: "Filtro de pipeline",
	},
	fr: {
		searchPlaceholder: "Rechercher par nom d'événement, suffixe, résumé ou champ de payload (ex. documentLiveness, zelfKey, compareResult)…",
		allPipelines: "Tous les pipelines",
		allDomains: "Tous les domaines",
		terminalOnly: "Terminaux uniquement",
		clearFilters: "Effacer les filtres",
		showingCount: (n, total) => `${n} sur ${total} événements`,
		colStep: "#",
		colEvent: "Type d'événement",
		colSummary: "Déclenchement",
		colMeta: "Attributs",
		colAction: "Détails",
		inspect: "Inspecter",
		noMatches: "Aucun événement webhook ne correspond aux filtres actuels.",
		prev: "Préc.",
		next: "Suiv.",
		close: "Fermer l'inspecteur d'événements",
		copy: "Copier",
		copyType: "Copier le type d'événement",
		copied: "Copié",
		copyForAi: "Copier pour l'IA",
		copiedAi: "Markdown copié pour l'IA",
		openFullPage: "Ouvrir la page complète",
		whyAndWhen: "Pourquoi et quand il se déclenche",
		edgeCases: "Cas limites et notes",
		lifecycle: "Cycle de vie de l'événement",
		preceding: "Précédents",
		current: "Actuel",
		possibleNext: "Suivants",
		howDelivered: "Mode de livraison",
		methodEnvelope: "Méthode et enveloppe",
		signing: "Vérification de signature",
		idempotency: "Clé d'idempotence",
		retries: "Calendrier des tentatives",
		timeout: "Délai par défaut",
		retentionPurge: "Purge éphémère",
		redacted: "Champs masqués",
		patterns: "Motifs `events` compatibles",
		yes: "Oui",
		no: "Non",
		none: "Aucun",
		payloadAndHeaders: "Payload exact et en-têtes",
		tabPayload: "Payload JSON",
		tabHeaders: "En-têtes HTTP",
		fieldReference: "Référence champ par champ",
		colPath: "Chemin du champ",
		colType: "Type",
		colRequired: "Req.",
		colDesc: "Description",
		recommendedActions: "Actions backend recommandées",
		receiverSnippets: "Exemples de récepteur",
		testEvent: "Tester cet événement",
		copyCurl: "Copier cURL",
		copyMcp: "Copier le prompt MCP",
		terminalBadge: "Terminal",
		purgeBadge: "Purge rétention",
		signedBadge: "Signé HMAC",
		allEventsLink: "Tous les événements pris en charge",
		tableAria: "Tableau de référence des événements webhook",
		pipelineFilterAria: "Filtre de pipeline",
	},
	pt: {
		searchPlaceholder: "Buscar por nome do evento, sufixo, resumo ou campo do payload (ex. documentLiveness, zelfKey, compareResult)…",
		allPipelines: "Todos os pipelines",
		allDomains: "Todos os domínios",
		terminalOnly: "Somente terminais",
		clearFilters: "Limpar filtros",
		showingCount: (n, total) => `${n} de ${total} eventos`,
		colStep: "#",
		colEvent: "Tipo de evento",
		colSummary: "Quando dispara",
		colMeta: "Atributos",
		colAction: "Detalhes",
		inspect: "Inspecionar",
		noMatches: "Nenhum evento de webhook corresponde aos filtros atuais.",
		prev: "Anterior",
		next: "Próximo",
		close: "Fechar inspetor de eventos",
		copy: "Copiar",
		copyType: "Copiar tipo de evento",
		copied: "Copiado",
		copyForAi: "Copiar para IA",
		copiedAi: "Markdown copiado para IA",
		openFullPage: "Abrir página completa",
		whyAndWhen: "Por que e quando dispara",
		edgeCases: "Casos de borda e notas",
		lifecycle: "Ciclo de vida do evento",
		preceding: "Anteriores",
		current: "Atual",
		possibleNext: "Próximos",
		howDelivered: "Como é entregue",
		methodEnvelope: "Método e envelope",
		signing: "Verificação de assinatura",
		idempotency: "Chave de idempotência",
		retries: "Agenda de tentativas",
		timeout: "Timeout padrão",
		retentionPurge: "Expurgo efêmero",
		redacted: "Campos ocultados",
		patterns: "Padrões `events` compatíveis",
		yes: "Sim",
		no: "Não",
		none: "Nenhum",
		payloadAndHeaders: "Payload exato e cabeçalhos",
		tabPayload: "Payload JSON",
		tabHeaders: "Cabeçalhos HTTP",
		fieldReference: "Referência campo a campo",
		colPath: "Caminho do campo",
		colType: "Tipo",
		colRequired: "Obrig.",
		colDesc: "Descrição",
		recommendedActions: "Ações recomendadas no backend",
		receiverSnippets: "Exemplos de receptor",
		testEvent: "Testar este evento",
		copyCurl: "Copiar cURL",
		copyMcp: "Copiar prompt MCP",
		terminalBadge: "Terminal",
		purgeBadge: "Expurgo retenção",
		signedBadge: "Assinado HMAC",
		allEventsLink: "Todos os eventos suportados",
		tableAria: "Tabela de referência de eventos de webhook",
		pipelineFilterAria: "Filtro de pipeline",
	},
	ko: {
		searchPlaceholder: "이벤트 이름, 접미사, 요약 또는 페이로드 필드로 검색 (예: documentLiveness, zelfKey, compareResult)…",
		allPipelines: "모든 파이프라인",
		allDomains: "모든 도메인",
		terminalOnly: "종료 이벤트만",
		clearFilters: "필터 초기화",
		showingCount: (n, total) => `${total}개 중 ${n}개 이벤트`,
		colStep: "#",
		colEvent: "이벤트 유형",
		colSummary: "발생 시점",
		colMeta: "속성",
		colAction: "상세",
		inspect: "검사",
		noMatches: "현재 필터와 일치하는 웹훅 이벤트가 없습니다.",
		prev: "이전",
		next: "다음",
		close: "이벤트 검사기 닫기",
		copy: "복사",
		copyType: "이벤트 유형 복사",
		copied: "복사됨",
		copyForAi: "AI용 복사",
		copiedAi: "AI용 Markdown 복사됨",
		openFullPage: "전체 페이지 열기",
		whyAndWhen: "발생 원인 및 시점",
		edgeCases: "예외 사례 및 참고사항",
		lifecycle: "이벤트 수명 주기",
		preceding: "이전 이벤트",
		current: "현재",
		possibleNext: "다음 이벤트",
		howDelivered: "전달 방식",
		methodEnvelope: "메서드 및 봉투 구조",
		signing: "서명 검증",
		idempotency: "멱등성 키",
		retries: "재시도 일정",
		timeout: "기본 타임아웃",
		retentionPurge: "임시 보관 삭제",
		redacted: "마스킹 필드",
		patterns: "일치하는 `events` 패턴",
		yes: "예",
		no: "아니오",
		none: "없음",
		payloadAndHeaders: "정확한 페이로드 및 헤더",
		tabPayload: "JSON 페이로드",
		tabHeaders: "HTTP 헤더",
		fieldReference: "필드별 레퍼런스",
		colPath: "필드 경로",
		colType: "타입",
		colRequired: "필수",
		colDesc: "설명",
		recommendedActions: "권장 백엔드 처리 작업",
		receiverSnippets: "수신 핸들러 코드 스니펫",
		testEvent: "이 이벤트 테스트",
		copyCurl: "cURL 복사",
		copyMcp: "MCP 프롬프트 복사",
		terminalBadge: "종료",
		purgeBadge: "보관 삭제",
		signedBadge: "HMAC 서명",
		allEventsLink: "지원되는 모든 이벤트",
		tableAria: "웹훅 이벤트 레퍼런스 테이블",
		pipelineFilterAria: "파이프라인 필터",
	},
	ja: {
		searchPlaceholder: "イベント名、サフィックス、概要、ペイロード項目で検索（例: documentLiveness, zelfKey, compareResult）…",
		allPipelines: "すべてのパイプライン",
		allDomains: "すべてのドメイン",
		terminalOnly: "終端イベントのみ",
		clearFilters: "フィルターをクリア",
		showingCount: (n, total) => `${total} 件中 ${n} 件のイベント`,
		colStep: "#",
		colEvent: "イベント種別",
		colSummary: "発火タイミング",
		colMeta: "属性",
		colAction: "詳細",
		inspect: "詳細を見る",
		noMatches: "現在のフィルターに一致する Webhook イベントはありません。",
		prev: "前へ",
		next: "次へ",
		close: "イベントインスペクターを閉じる",
		copy: "コピー",
		copyType: "イベント種別をコピー",
		copied: "コピーしました",
		copyForAi: "AI 用にコピー",
		copiedAi: "AI 用 Markdown をコピーしました",
		openFullPage: "専用ページを開く",
		whyAndWhen: "発火理由とタイミング",
		edgeCases: "エッジケースと運用上の注意",
		lifecycle: "イベントライフサイクル",
		preceding: "先行イベント",
		current: "現在",
		possibleNext: "後続イベント",
		howDelivered: "配信仕様",
		methodEnvelope: "メソッドとエンベロープ",
		signing: "署名検証",
		idempotency: "冪等性キー",
		retries: "リトライスケジュール",
		timeout: "デフォルトタイムアウト",
		retentionPurge: "一時保持パージ",
		redacted: "マスク対象フィールド",
		patterns: "一致する `events` パターン",
		yes: "はい",
		no: "いいえ",
		none: "なし",
		payloadAndHeaders: "ペイロードとヘッダー詳細",
		tabPayload: "JSON ペイロード",
		tabHeaders: "HTTP ヘッダー",
		fieldReference: "フィールド別リファレンス",
		colPath: "フィールドパス",
		colType: "型",
		colRequired: "必須",
		colDesc: "説明",
		recommendedActions: "推奨されるバックエンド処理",
		receiverSnippets: "受信ハンドラー実装例",
		testEvent: "このイベントをテスト",
		copyCurl: "cURL をコピー",
		copyMcp: "MCP プロンプトをコピー",
		terminalBadge: "終端",
		purgeBadge: "保持パージ",
		signedBadge: "HMAC 署名済み",
		allEventsLink: "対応イベント一覧",
		tableAria: "Webhook イベントリファレンス一覧",
		pipelineFilterAria: "パイプラインフィルター",
	},
	zh: {
		searchPlaceholder: "按事件名称、后缀、摘要或载荷字段搜索（例如 documentLiveness、zelfKey、compareResult）…",
		allPipelines: "全部通道",
		allDomains: "全部业务域",
		terminalOnly: "仅终态事件",
		clearFilters: "清除筛选",
		showingCount: (n, total) => `共 ${total} 个事件中的 ${n} 个`,
		colStep: "#",
		colEvent: "事件类型",
		colSummary: "触发时机",
		colMeta: "属性",
		colAction: "详情",
		inspect: "查看",
		noMatches: "没有符合当前筛选条件的 Webhook 事件。",
		prev: "上一个",
		next: "下一个",
		close: "关闭事件检查器",
		copy: "复制",
		copyType: "复制事件类型",
		copied: "已复制",
		copyForAi: "复制给 AI",
		copiedAi: "已复制 AI Markdown",
		openFullPage: "打开完整页面",
		whyAndWhen: "触发原因与时机",
		edgeCases: "边界情况与注意事项",
		lifecycle: "事件生命周期",
		preceding: "前置事件",
		current: "当前",
		possibleNext: "后续事件",
		howDelivered: "投递方式",
		methodEnvelope: "HTTP 方法与信封结构",
		signing: "签名校验",
		idempotency: "幂等键",
		retries: "重试计划",
		timeout: "默认超时",
		retentionPurge: "临时数据清理",
		redacted: "脱敏字段",
		patterns: "匹配的 `events` 订阅模式",
		yes: "是",
		no: "否",
		none: "无",
		payloadAndHeaders: "精确载荷与请求头",
		tabPayload: "JSON 载荷",
		tabHeaders: "HTTP 请求头",
		fieldReference: "逐字段参考",
		colPath: "字段路径",
		colType: "类型",
		colRequired: "必填",
		colDesc: "说明",
		recommendedActions: "推荐后端处理动作",
		receiverSnippets: "接收端代码示例",
		testEvent: "测试此事件",
		copyCurl: "复制 cURL",
		copyMcp: "复制 MCP 提示词",
		terminalBadge: "终态",
		purgeBadge: "触发清理",
		signedBadge: "HMAC 签名",
		allEventsLink: "所有支持事件",
		tableAria: "Webhook 事件参考表",
		pipelineFilterAria: "通道筛选",
	},
};

function parseStepSortKey(stepOrder) {
	if (!stepOrder) return [999, ""];
	const match = String(stepOrder).match(/^(\d+)([a-z]*)$/i);
	if (!match) return [998, String(stepOrder)];
	return [parseInt(match[1], 10), (match[2] || "").toLowerCase()];
}

function compareByStep(a, b) {
	const [numA, subA] = parseStepSortKey(a.stepOrder);
	const [numB, subB] = parseStepSortKey(b.stepOrder);
	if (numA !== numB) return numA - numB;
	if (subA !== subB) return subA.localeCompare(subB);
	return a.fullType.localeCompare(b.fullType);
}

function eventPageUrl(event, locale) {
	const loc = normalizeLocale(locale);
	if (loc === "en") return `/resources/webhooks/events/${event.slugEn}`;
	if (loc === "es") return `/verifik-es/resources/webhooks/eventos/${event.slugEs}`;
	return `/verifik-${loc}/resources/webhooks/events/${event.slugEn}`;
}

function supportedEventsUrl(locale) {
	const loc = normalizeLocale(locale);
	if (loc === "en") return "/resources/supported-events";
	if (loc === "es") return "/verifik-es/resources/eventos-soportados";
	return `/verifik-${loc}/resources/supported-events`;
}

function formatHeadersText(headers) {
	return Object.entries(headers || {})
		.map(([k, v]) => `${k}: ${v}`)
		.join("\n");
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

function buildReceiverSnippet(event, lang) {
	const evType = event.fullType;

	if (event.pipeline === "reports_b2c_v3") {
		if (lang === "nextjs") {
			return `import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET ?? '';

function canonicalJson(v: unknown): string {
  if (Array.isArray(v)) return \`[\${v.map((x) => (x === undefined ? 'null' : canonicalJson(x))).join(',')}]\`;
  if (v && typeof v === 'object') {
    const rec = v as Record<string, unknown>;
    return \`{\${Object.keys(rec).filter((k) => rec[k] !== undefined).sort().map((k) => \`\${JSON.stringify(k)}:\${canonicalJson(rec[k])}\`).join(',')}}\`;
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
  const ok = sigs.some((s) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(s.trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
  if (!ok) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  if (payload.webhook_type === '${evType}') {
    console.log('${evType}', payload.event_id, payload.order_id || payload.pack_order_id);
  }
  return NextResponse.json({ received: true });
}`;
		}
		if (lang === "python") {
			return `import hashlib, hmac, json, os, time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_REPORTS_B2C_WEBHOOK_SECRET"]

@app.post("/webhooks/verifik-reports-b2c")
async def handle_reports_b2c(request: Request):
    payload = await request.json()
    ts = int(request.headers.get("x-timestamp", "0"))
    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Expired timestamp")
    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    expected = hmac.new(SECRET.encode(), canonical.encode(), hashlib.sha256).hexdigest()
    sigs = [request.headers.get("x-signature-v2"), request.headers.get("x-signature-v2-previous")]
    if not any(s and hmac.compare_digest(expected, s.strip().lower()) for s in sigs):
        raise HTTPException(status_code=401, detail="Invalid signature")
    if payload.get("webhook_type") == "${evType}":
        print("Handled ${evType}:", payload.get("order_id") or payload.get("pack_order_id"))
    return {"received": True}`;
		}
		return `import crypto from 'node:crypto';
import express from 'express';

const app = express();
app.use(express.json({ limit: '1mb' }));
const SECRET = process.env.VERIFIK_REPORTS_B2C_WEBHOOK_SECRET;

function canonicalJson(v) {
  if (Array.isArray(v)) return \`[\${v.map((x) => (x === undefined ? 'null' : canonicalJson(x))).join(',')}]\`;
  if (v && typeof v === 'object') {
    return \`{\${Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => \`\${JSON.stringify(k)}:\${canonicalJson(v[k])}\`).join(',')}}\`;
  }
  return JSON.stringify(v ?? null);
}

app.post('/webhooks/verifik-reports-b2c', (req, res) => {
  const ts = Number(req.headers['x-timestamp']);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return res.sendStatus(401);
  const expected = crypto.createHmac('sha256', SECRET).update(canonicalJson(req.body), 'utf8').digest('hex');
  const ok = [req.headers['x-signature-v2'], req.headers['x-signature-v2-previous']].filter(Boolean).some((s) => {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(String(s).trim().toLowerCase(), 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
  if (!ok) return res.sendStatus(401);
  if (req.body.webhook_type === '${evType}') {
    console.log('Handled ${evType}:', req.body.order_id || req.body.pack_order_id);
  }
  return res.json({ received: true });
});`;
	}

	if (event.pipeline === "smart_access_v3") {
		if (lang === "nextjs") {
			return `import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET ?? '';

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const parts = Object.fromEntries((req.headers.get('x-verifik-signature') ?? '').split(',').map((s) => s.trim().split('=')));
  const ts = Number(parts.t);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return NextResponse.json({ error: 'Expired timestamp' }, { status: 401 });
  }
  const expected = crypto.createHmac('sha256', SECRET).update(\`\${ts}.\${rawBody}\`, 'utf8').digest('hex');
  const a = Buffer.from(parts.v1 || '', 'hex');
  const b = Buffer.from(expected, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }
  const evt = JSON.parse(rawBody);
  if (evt.type === '${evType}') console.log('${evType}', evt.id, evt.data);
  return NextResponse.json({ received: true });
}`;
		}
		if (lang === "python") {
			return `import hashlib, hmac, json, os, time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_SMARTACCESS_WEBHOOK_SECRET"]

@app.post("/webhooks/verifik-auth")
async def handle_auth(request: Request):
    raw_body = await request.body()
    parts = dict(s.strip().split("=", 1) for s in request.headers.get("x-verifik-signature", "").split(",") if "=" in s)
    ts = int(parts.get("t", "0"))
    if abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Expired timestamp")
    expected = hmac.new(SECRET.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, parts.get("v1", "")):
        raise HTTPException(status_code=401, detail="Invalid signature")
    evt = json.loads(raw_body.decode())
    if evt.get("type") == "${evType}":
        print("Handled ${evType}:", evt.get("id"), evt.get("data"))
    return {"received": True}`;
		}
		return `import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_SMARTACCESS_WEBHOOK_SECRET;

app.post('/webhooks/verifik-auth', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  const parts = Object.fromEntries((req.headers['x-verifik-signature'] || '').split(',').map((s) => s.trim().split('=')));
  const ts = Number(parts.t);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return res.sendStatus(401);
  const expected = crypto.createHmac('sha256', SECRET).update(\`\${ts}.\${rawBody}\`, 'utf8').digest('hex');
  const a = Buffer.from(parts.v1 || '', 'hex');
  const b = Buffer.from(expected, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.sendStatus(401);
  const evt = JSON.parse(rawBody);
  if (evt.type === '${evType}') console.log('Handled ${evType}:', evt.id, evt.data);
  return res.json({ received: true });
});`;
	}

	if (lang === "nextjs") {
		return `import crypto from 'node:crypto';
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
  if (!v1.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s, 'utf8'), expected))) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }
  const { type, object } = JSON.parse(rawBody);
  if (type === '${evType}') {
    console.log('${evType}', req.headers.get('x-verifik-event-id'), object?._id || object?.alertId || object?.reportId);
  }
  return NextResponse.json({ received: true });
}`;
	}
	if (lang === "python") {
		return `import hashlib, hmac, json, os, time
from fastapi import FastAPI, HTTPException, Request

app = FastAPI()
SECRET = os.environ["VERIFIK_WEBHOOK_SECRET"]

@app.post("/webhooks/verifik")
async def handle_verifik(request: Request):
    raw_body = await request.body()
    ts, sigs = None, []
    for part in request.headers.get("x-verifik-signature", "").split(","):
        if "=" in part:
            k, v = part.strip().split("=", 1)
            if k == "t" and v.isdigit(): ts = int(v)
            elif k == "v1" and v: sigs.append(v)
    if ts is None or not sigs or abs(int(time.time()) - ts) > 300:
        raise HTTPException(status_code=401, detail="Invalid signature")
    expected = hmac.new(SECRET.encode(), f"{ts}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not any(hmac.compare_digest(expected, s) for s in sigs):
        raise HTTPException(status_code=401, detail="Invalid signature")
    payload = json.loads(raw_body.decode())
    if payload.get("type") == "${evType}":
        obj = payload.get("object", {})
        print("Handled ${evType}:", obj.get("_id") or obj.get("alertId") or obj.get("reportId"))
    return {"received": True}`;
	}
	return `import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const seen = new Set();

app.post('/webhooks/verifik', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  const header = req.headers['x-verifik-signature'] || '';
  let ts = NaN;
  const sigs = [];
  for (const seg of header.split(',')) {
    const [k, v] = seg.trim().split('=');
    if (k === 't') ts = Number(v);
    if (k === 'v1' && v) sigs.push(v);
  }
  if (!Number.isFinite(ts) || !sigs.length || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return res.sendStatus(401);
  const expected = Buffer.from(crypto.createHmac('sha256', SECRET).update(\`\${ts}.\${rawBody}\`, 'utf8').digest('hex'), 'utf8');
  if (!sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s, 'utf8'), expected))) return res.sendStatus(401);

  const eventId = req.headers['x-verifik-event-id'];
  if (eventId && seen.has(eventId)) return res.json({ received: true, duplicate: true });
  if (eventId) seen.add(eventId);

  const { type, object } = JSON.parse(rawBody);
  res.json({ received: true });
  if (type === '${evType}') console.log('Handled ${evType}:', object?._id || object?.alertId || object?.reportId);
});`;
}

function buildAiMarkdownContract(event, locale) {
	const loc = normalizeLocale(locale);
	const lines = [
		`# Verifik Webhook Event: \`${event.fullType}\``,
		"",
		`- **Title**: ${pickText(event.title, loc)}`,
		`- **Pipeline**: ${getPipelineLabel(event.pipeline, loc, false)}`,
		`- **Envelope**: \`${event.howDelivered.method}\` \`${event.howDelivered.envelope}\``,
		`- **Signing**: ${pickText(event.howDelivered.signing, loc)}`,
		`- **Idempotency Key**: \`${event.howDelivered.idempotencyHeader}\``,
		`- **Retries**: ${pickText(event.howDelivered.retryPolicy, loc)}`,
		`- **Terminal**: ${event.isTerminal ? "Yes" : "No"} | **Ephemeral Retention Purge**: ${event.triggersRetentionPurge ? "Yes" : "No"}`,
		`- **Subscription Patterns**: ${event.subscriptionPatterns.map((p) => `\`${p}\``).join(", ")}`,
		"",
		`## Summary`,
		pickText(event.summary, loc),
		"",
		`## Why & When`,
		...pickList(event.whyAndWhen, loc).map((b) => `- ${b}`),
		"",
		`## Sample JSON Payload`,
		"```json",
		JSON.stringify(event.samplePayload, null, 2),
		"```",
		"",
		`## Key Fields`,
		...event.fields.map((fld) => `- \`${fld.path}\` (\`${fld.type}\`, ${fld.required ? "required" : "optional"}): ${pickText(fld.description, loc)}`),
		"",
		`## Recommended Actions`,
		...pickList(event.recommendedActions, loc).map((a, i) => `${i + 1}. ${a}`),
		"",
		`Docs: https://docs.verifik.co${eventPageUrl(event, loc)}/`,
	];
	return lines.join("\n");
}

function getSeverityBadgeClass(severity) {
	if (severity === "success") return styles.badgeSuccess;
	if (severity === "failure") return styles.badgeFailure;
	if (severity === "warning") return styles.badgeWarning;
	return styles.badgeInfo;
}

function getSeverityLabel(severity, locale) {
	const loc = normalizeLocale(locale);
	return SEVERITY_LABELS[loc]?.[severity] || SEVERITY_LABELS.en[severity] || severity;
}

function useCopyFlag(timeoutMs = 1800) {
	const [copiedKey, setCopiedKey] = useState(null);
	const timerRef = useRef(null);

	const copy = useCallback(
		(key, text) => {
			if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
				navigator.clipboard.writeText(text).catch(() => {});
			}
			setCopiedKey(key);
			if (timerRef.current) clearTimeout(timerRef.current);
			timerRef.current = setTimeout(() => setCopiedKey(null), timeoutMs);
		},
		[timeoutMs]
	);

	useEffect(() => () => timerRef.current && clearTimeout(timerRef.current), []);
	return { copiedKey, copy };
}

function CodeHighlight({ code, language = "json" }) {
	const prismLang = language === "http" || language === "bash" ? "yaml" : language;
	return (
		<Highlight theme={themes.nightOwl} code={String(code).trim()} language={prismLang}>
			{({ className, style, tokens, getLineProps, getTokenProps }) => (
				<pre className={`${className} ${styles.codePre}`} style={{ ...style, background: "transparent" }}>
					{tokens.map((line, i) => (
						<div key={i} {...getLineProps({ line })}>
							{line.map((token, key) => (
								<span key={key} {...getTokenProps({ token })} />
							))}
						</div>
					))}
				</pre>
			)}
		</Highlight>
	);
}

/**
 * Native <dialog closedby="any"> slide-over webhook event inspector.
 * Strictly follows Modern Web Guidance:
 * - Native <dialog closedby="any" aria-labelledby={titleId}> opened via showModal()
 * - No role="dialog", no aria-modal, no manual Escape handler, no body overflow locking
 * - Mandatory Safari light-dismiss fallback via pointerdown+pointerup outside rect
 * - Scroll containment via :modal and ::backdrop CSS
 */
export function WebhookEventDrawer({
	event,
	eventsList = [],
	locale = "en",
	onClose,
	onSelectEvent,
}) {
	const loc = normalizeLocale(locale);
	const t = COPY[loc] || COPY.en;
	const dialogRef = useRef(null);
	const titleId = useId();
	const pointerDownOutsideRef = useRef(false);
	const [payloadTab, setPayloadTab] = useState("payload");
	const [codeTab, setCodeTab] = useState("nodejs");
	const { copiedKey, copy } = useCopyFlag();

	// Open / close native modal dialog reactively
	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		if (event) {
			if (!dialog.open && typeof dialog.showModal === "function") {
				dialog.showModal();
			}
		} else if (dialog.open) {
			dialog.close();
		}
	}, [event]);

	// Mandatory Safari light-dismiss fallback for browsers without HTMLDialogElement.prototype.closedBy
	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog || typeof HTMLDialogElement === "undefined") return;
		if ("closedBy" in HTMLDialogElement.prototype) return;

		const isOutside = (e) => {
			if (e.target !== dialog) return false;
			const rect = dialog.getBoundingClientRect();
			return (
				e.clientY < rect.top ||
				e.clientY > rect.top + rect.height ||
				e.clientX < rect.left ||
				e.clientX > rect.left + rect.width
			);
		};

		const onPointerDown = (e) => {
			pointerDownOutsideRef.current = isOutside(e);
		};
		const onPointerUp = (e) => {
			if (pointerDownOutsideRef.current && isOutside(e)) {
				dialog.close();
			}
			pointerDownOutsideRef.current = false;
		};

		dialog.addEventListener("pointerdown", onPointerDown);
		dialog.addEventListener("pointerup", onPointerUp);
		return () => {
			dialog.removeEventListener("pointerdown", onPointerDown);
			dialog.removeEventListener("pointerup", onPointerUp);
		};
	}, []);

	// Reset drawer scroll to top when stepping between events
	const bodyRef = useRef(null);
	useEffect(() => {
		if (bodyRef.current) bodyRef.current.scrollTop = 0;
	}, [event?.id]);

	const activeIndex = useMemo(() => {
		if (!event || !eventsList.length) return -1;
		return eventsList.findIndex((item) => item.id === event.id);
	}, [event, eventsList]);

	const prevEvent = activeIndex > 0 ? eventsList[activeIndex - 1] : null;
	const nextEvent = activeIndex >= 0 && activeIndex < eventsList.length - 1 ? eventsList[activeIndex + 1] : null;

	const pipelineMeta = event ? catalog.pipelines[event.pipeline] : null;
	const domainMeta = event ? catalog.domains[event.domain] : null;
	const precedingEvents = useMemo(
		() => (event?.lifecycle?.preceding || []).map((id) => EVENTS_BY_ID.get(id)).filter(Boolean),
		[event]
	);
	const nextEvents = useMemo(
		() => (event?.lifecycle?.next || []).map((id) => EVENTS_BY_ID.get(id)).filter(Boolean),
		[event]
	);

	const formattedPayload = useMemo(
		() => (event ? JSON.stringify(event.samplePayload, null, 2) : ""),
		[event]
	);
	const formattedHeaders = useMemo(
		() => (event ? formatHeadersText(event.sampleHeaders) : ""),
		[event]
	);
	const activeHandlerCode = useMemo(
		() => (event ? buildReceiverSnippet(event, codeTab) : ""),
		[event, codeTab]
	);
	const testCurl = useMemo(() => (event ? buildTestCurl(event) : ""), [event]);

	return (
		<dialog
			ref={dialogRef}
			closedby="any"
			aria-labelledby={titleId}
			className={styles.drawer}
			onClose={() => onClose?.()}
		>
			{event && (
				<>
					<div className={styles.drawerTopBar}>
						<div className={styles.drawerNavGroup}>
							<button
								type="button"
								className={styles.drawerNavBtn}
								disabled={!prevEvent}
								onClick={() => prevEvent && onSelectEvent?.(prevEvent)}
							>
								<ArrowLeft size={14} aria-hidden="true" />
								{t.prev}
							</button>
							<button
								type="button"
								className={styles.drawerNavBtn}
								disabled={!nextEvent}
								onClick={() => nextEvent && onSelectEvent?.(nextEvent)}
							>
								{t.next}
								<ArrowRight size={14} aria-hidden="true" />
							</button>
							{activeIndex >= 0 && (
								<span className={styles.drawerCounter}>
									{activeIndex + 1} / {eventsList.length}
								</span>
							)}
						</div>
						<button
							type="button"
							className={styles.drawerCloseBtn}
							aria-label={t.close}
							onClick={() => dialogRef.current?.close()}
						>
							<X size={16} aria-hidden="true" />
						</button>
					</div>

					<div ref={bodyRef} className={styles.drawerBody}>
						{/* Hero Header */}
						<div className={styles.drawerHero}>
							<div className={styles.drawerTypeRow}>
								<button
									type="button"
									className={styles.drawerTypeBadge}
									title={t.copyType}
									onClick={() => copy("type", event.fullType)}
								>
									<span>{event.fullType}</span>
									{copiedKey === "type" ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
								</button>
								<span className={`${styles.badge} ${styles.badgePipeline}`}>
									{getPipelineLabel(event.pipeline, loc, true)}
								</span>
								<span className={`${styles.badge} ${getSeverityBadgeClass(event.severity)}`}>
									{getSeverityLabel(event.severity, loc)}
								</span>
								{event.isTerminal && (
									<span className={`${styles.badge} ${styles.badgeTerminal}`}>{t.terminalBadge}</span>
								)}
								{event.triggersRetentionPurge && (
									<span className={`${styles.badge} ${styles.badgePurge}`}>{t.purgeBadge}</span>
								)}
							</div>

							<h2 id={titleId} className={styles.drawerTitle}>
								{pickText(event.title, loc)}
							</h2>
							<p className={styles.drawerSummary}>{pickText(event.summary, loc)}</p>

							<div className={styles.drawerActionBar}>
								<button
									type="button"
									className={styles.primaryActionBtn}
									onClick={() => copy("ai", buildAiMarkdownContract(event, loc))}
								>
									{copiedKey === "ai" ? <Check size={14} aria-hidden="true" /> : <Sparkles size={14} aria-hidden="true" />}
									{copiedKey === "ai" ? t.copiedAi : t.copyForAi}
								</button>
								<Link
									to={eventPageUrl(event, loc)}
									className={styles.secondaryActionBtn}
									onClick={() => dialogRef.current?.close()}
								>
									<span>{t.openFullPage}</span>
									<ExternalLink size={13} aria-hidden="true" />
								</Link>
							</div>
						</div>

						{/* Why & When + Edge Cases */}
						<section className={styles.drawerSection}>
							<h3 className={styles.drawerSectionHeading}>{t.whyAndWhen}</h3>
							<ul className={styles.bulletList}>
								{pickList(event.whyAndWhen, loc).map((item, idx) => (
									<li key={idx}>{item}</li>
								))}
							</ul>
							{pickList(event.edgeCases, loc).length > 0 && (
								<div className={styles.edgeCaseBox}>
									<div className={styles.edgeCaseTitle}>{t.edgeCases}</div>
									<ul className={styles.bulletList}>
										{pickList(event.edgeCases, loc).map((note, idx) => (
											<li key={idx}>{note}</li>
										))}
									</ul>
								</div>
							)}
						</section>

						{/* Lifecycle Navigation */}
						{(precedingEvents.length > 0 || nextEvents.length > 0) && (
							<section className={styles.drawerSection}>
								<h3 className={styles.drawerSectionHeading}>{t.lifecycle}</h3>
								<div className={styles.lifecycleFlow}>
									{precedingEvents.length > 0 && (
										<div className={styles.lifecycleRow}>
											<span className={styles.lifecycleLabel}>{t.preceding}</span>
											{precedingEvents.map((rel) => (
												<button
													key={rel.id}
													type="button"
													className={styles.lifecyclePill}
													onClick={() => onSelectEvent?.(rel)}
												>
													{rel.fullType}
												</button>
											))}
										</div>
									)}
									<div className={styles.lifecycleRow}>
										<span className={styles.lifecycleLabel}>{t.current}</span>
										<span className={styles.lifecyclePillCurrent}>{event.fullType}</span>
									</div>
									{nextEvents.length > 0 && (
										<div className={styles.lifecycleRow}>
											<span className={styles.lifecycleLabel}>{t.possibleNext}</span>
											{nextEvents.map((rel) => (
												<button
													key={rel.id}
													type="button"
													className={styles.lifecyclePill}
													onClick={() => onSelectEvent?.(rel)}
												>
													{rel.fullType}
												</button>
											))}
										</div>
									)}
								</div>
							</section>
						)}

						{/* How It's Delivered */}
						<section className={styles.drawerSection}>
							<h3 className={styles.drawerSectionHeading}>{t.howDelivered}</h3>
							<div className={styles.specGrid}>
								<div className={styles.specCard}>
									<span className={styles.specKey}>{t.methodEnvelope}</span>
									<span className={`${styles.specVal} ${styles.specMono}`}>
										{event.howDelivered.method} · {event.howDelivered.envelope}
									</span>
								</div>
								<div className={styles.specCard}>
									<span className={styles.specKey}>{t.idempotency}</span>
									<span className={`${styles.specVal} ${styles.specMono}`}>
										{event.howDelivered.idempotencyHeader}
									</span>
								</div>
								<div className={`${styles.specCard} ${styles.specCardFull}`}>
									<span className={styles.specKey}>{t.signing}</span>
									<span className={styles.specVal}>{pickText(event.howDelivered.signing, loc)}</span>
								</div>
								<div className={`${styles.specCard} ${styles.specCardFull}`}>
									<span className={styles.specKey}>{t.retries}</span>
									<span className={styles.specVal}>{pickText(event.howDelivered.retryPolicy, loc)}</span>
								</div>
								<div className={styles.specCard}>
									<span className={styles.specKey}>{t.timeout}</span>
									<span className={`${styles.specVal} ${styles.specMono}`}>
										{event.howDelivered.timeoutDefaultMs} ms
									</span>
								</div>
								<div className={styles.specCard}>
									<span className={styles.specKey}>{t.retentionPurge}</span>
									<span className={styles.specVal}>
										{event.triggersRetentionPurge ? t.yes : t.no}
									</span>
								</div>
								<div className={styles.specCard}>
									<span className={styles.specKey}>{t.redacted}</span>
									<span className={`${styles.specVal} ${styles.specMono}`}>
										{event.howDelivered.redactedFields.length
											? event.howDelivered.redactedFields.join(", ")
											: t.none}
									</span>
								</div>
								<div className={styles.specCard}>
									<span className={styles.specKey}>{t.patterns}</span>
									<span className={`${styles.specVal} ${styles.specMono}`}>
										{event.subscriptionPatterns.join(", ")}
									</span>
								</div>
							</div>
						</section>

						{/* Payload & Headers */}
						<section className={styles.drawerSection}>
							<h3 className={styles.drawerSectionHeading}>{t.payloadAndHeaders}</h3>
							<div className={styles.codePanel}>
								<div className={styles.codePanelHeader}>
									<div className={styles.codeTabGroup}>
										<button
											type="button"
											className={`${styles.codeTab} ${payloadTab === "payload" ? styles.codeTabActive : ""}`}
											onClick={() => setPayloadTab("payload")}
										>
											{t.tabPayload}
										</button>
										<button
											type="button"
											className={`${styles.codeTab} ${payloadTab === "headers" ? styles.codeTabActive : ""}`}
											onClick={() => setPayloadTab("headers")}
										>
											{t.tabHeaders}
										</button>
									</div>
									<button
										type="button"
										className={styles.codeCopyBtn}
										onClick={() =>
											copy("payload", payloadTab === "payload" ? formattedPayload : formattedHeaders)
										}
									>
										{copiedKey === "payload" ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
										{copiedKey === "payload" ? t.copied : t.copy}
									</button>
								</div>
								<CodeHighlight
									code={payloadTab === "payload" ? formattedPayload : formattedHeaders}
									language={payloadTab === "payload" ? "json" : "http"}
								/>
							</div>
						</section>

						{/* Field-by-Field Reference */}
						<section className={styles.drawerSection}>
							<h3 className={styles.drawerSectionHeading}>{t.fieldReference}</h3>
							<div className={styles.schemaTableWrap}>
								<table className={styles.schemaTable}>
									<thead>
										<tr>
											<th scope="col">{t.colPath}</th>
											<th scope="col">{t.colType}</th>
											<th scope="col">{t.colRequired}</th>
											<th scope="col">{t.colDesc}</th>
										</tr>
									</thead>
									<tbody>
										{event.fields.map((fld) => (
											<tr key={fld.path}>
												<td>
													<span className={styles.fieldPathCode}>{fld.path}</span>
												</td>
												<td>
													<span className={styles.fieldTypeCode}>{fld.type}</span>
												</td>
												<td>{fld.required ? t.yes : t.no}</td>
												<td>{pickText(fld.description, loc)}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</section>

						{/* Recommended Actions */}
						<section className={styles.drawerSection}>
							<h3 className={styles.drawerSectionHeading}>{t.recommendedActions}</h3>
							<ul className={styles.bulletList}>
								{pickList(event.recommendedActions, loc).map((action, idx) => (
									<li key={idx}>{action}</li>
								))}
							</ul>
						</section>

						{/* Receiver Handler Snippets */}
						<section className={styles.drawerSection}>
							<h3 className={styles.drawerSectionHeading}>{t.receiverSnippets}</h3>
							<div className={styles.codePanel}>
								<div className={styles.codePanelHeader}>
									<div className={styles.codeTabGroup}>
										{[
											{ id: "nodejs", label: "Node.js (Express)" },
											{ id: "nextjs", label: "Next.js" },
											{ id: "python", label: "Python (FastAPI)" },
										].map((tab) => (
											<button
												key={tab.id}
												type="button"
												className={`${styles.codeTab} ${codeTab === tab.id ? styles.codeTabActive : ""}`}
												onClick={() => setCodeTab(tab.id)}
											>
												{tab.label}
											</button>
										))}
									</div>
									<button
										type="button"
										className={styles.codeCopyBtn}
										onClick={() => copy("handler", activeHandlerCode)}
									>
										{copiedKey === "handler" ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
										{copiedKey === "handler" ? t.copied : t.copy}
									</button>
								</div>
								<CodeHighlight
									code={activeHandlerCode}
									language={codeTab === "python" ? "python" : codeTab === "nextjs" ? "typescript" : "javascript"}
								/>
							</div>
						</section>

						{/* Test This Event */}
						<section className={styles.drawerSection}>
							<h3 className={styles.drawerSectionHeading}>{t.testEvent}</h3>
							<div className={styles.codePanel}>
								<div className={styles.codePanelHeader}>
									<span className={styles.codeTabActive} style={{ fontSize: "0.72rem", padding: "0.2rem 0.5rem", borderRadius: "5px" }}>
										{pipelineMeta?.testEndpoint}
									</span>
									<button
										type="button"
										className={styles.codeCopyBtn}
										onClick={() => copy("curl", testCurl)}
									>
										{copiedKey === "curl" ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
										{copiedKey === "curl" ? t.copied : t.copyCurl}
									</button>
								</div>
								<CodeHighlight code={testCurl} language="bash" />
							</div>

							<div className={styles.mcpBox}>
								<span>
									<strong>MCP</strong>: <code>verifik_describe_webhook_event({`"${event.fullType}"`})</code> ·{" "}
									<code>verifik_test_webhook</code>
								</span>
								<button
									type="button"
									className={styles.secondaryActionBtn}
									onClick={() =>
										copy(
											"mcp",
											`Use Verifik MCP tool verifik_describe_webhook_event with eventType="${event.fullType}", then generate a verified handler and test it with verifik_test_webhook.`
										)
									}
								>
									{copiedKey === "mcp" ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
									{copiedKey === "mcp" ? t.copied : t.copyMcp}
								</button>
							</div>
						</section>
					</div>
				</>
			)}
		</dialog>
	);
}

/**
 * Clickable semantic webhook event table with optional search/filter toolbar
 * and URL ?event=<id> deep-link synchronization.
 */
export function WebhookEventTable({
	domain,
	domains,
	pipeline,
	eventIds,
	locale = "en",
	showStepColumn = false,
	searchable = false,
	title,
}) {
	const loc = normalizeLocale(locale);
	const t = COPY[loc] || COPY.en;
	const [query, setQuery] = useState("");
	const [pipelineFilter, setPipelineFilter] = useState("all");
	const [domainFilter, setDomainFilter] = useState("all");
	const [terminalOnly, setTerminalOnly] = useState(false);
	const [selectedEvent, setSelectedEvent] = useState(null);

	// Base scoped event list for this table instance
	const scopedEvents = useMemo(() => {
		let list = catalog.events;
		if (Array.isArray(eventIds) && eventIds.length > 0) {
			const order = new Map(eventIds.map((id, idx) => [id, idx]));
			list = list
				.filter((ev) => order.has(ev.id) || order.has(ev.fullType) || order.has(ev.suffix))
				.sort((a, b) => {
					const ia = order.get(a.id) ?? order.get(a.fullType) ?? order.get(a.suffix) ?? 999;
					const ib = order.get(b.id) ?? order.get(b.fullType) ?? order.get(b.suffix) ?? 999;
					return ia - ib;
				});
		} else {
			if (pipeline) {
				list = list.filter((ev) => ev.pipeline === pipeline);
			}
			if (domain) {
				list = list.filter((ev) => ev.domain === domain);
			} else if (Array.isArray(domains) && domains.length > 0) {
				const set = new Set(domains);
				list = list.filter((ev) => set.has(ev.domain));
			}
			if (showStepColumn) {
				list = [...list].sort(compareByStep);
			}
		}
		return list;
	}, [domain, domains, pipeline, eventIds, showStepColumn]);

	// Available domains for dropdown when searchable
	const availableDomains = useMemo(() => {
		const seen = new Set();
		const out = [];
		for (const ev of scopedEvents) {
			if (pipelineFilter !== "all" && ev.pipeline !== pipelineFilter) continue;
			if (seen.has(ev.domain)) continue;
			seen.add(ev.domain);
			if (catalog.domains[ev.domain]) out.push(catalog.domains[ev.domain]);
		}
		return out;
	}, [scopedEvents, pipelineFilter]);

	// Filtered list
	const filteredEvents = useMemo(() => {
		if (!searchable) return scopedEvents;
		const needle = query.trim().toLowerCase();
		return scopedEvents.filter((ev) => {
			if (pipelineFilter !== "all" && ev.pipeline !== pipelineFilter) return false;
			if (domainFilter !== "all" && ev.domain !== domainFilter) return false;
			if (terminalOnly && !ev.isTerminal) return false;
			if (!needle) return true;
			const haystack = [
				ev.fullType,
				ev.suffix,
				ev.id,
				ev.title.en,
				ev.title.es,
				ev.summary.en,
				ev.summary.es,
				getDomainLabel(ev.domain, loc),
				getPipelineLabel(ev.pipeline, loc, false),
				...ev.fields.map((fld) => fld.path),
			]
				.join(" ")
				.toLowerCase();
			return haystack.includes(needle);
		});
	}, [scopedEvents, searchable, query, pipelineFilter, domainFilter, terminalOnly, loc]);

	// Sync ?event=<id> URL param on initial load (only open if event exists in this table's scoped list)
	useEffect(() => {
		if (typeof window === "undefined") return;
		const params = new URLSearchParams(window.location.search);
		const target = params.get("event");
		if (!target) return;
		const found = scopedEvents.find((ev) => ev.id === target || ev.fullType === target || ev.suffix === target);
		if (found) {
			setSelectedEvent(found);
		}
	}, [scopedEvents]);

	const openEvent = useCallback((ev) => {
		setSelectedEvent(ev);
		if (typeof window !== "undefined") {
			const url = new URL(window.location.href);
			url.searchParams.set("event", ev.id);
			window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
		}
	}, []);

	const closeEvent = useCallback(() => {
		setSelectedEvent(null);
		if (typeof window !== "undefined") {
			const url = new URL(window.location.href);
			if (url.searchParams.has("event")) {
				url.searchParams.delete("event");
				window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
			}
		}
	}, []);

	const hasActiveFilters = query.trim() !== "" || pipelineFilter !== "all" || domainFilter !== "all" || terminalOnly;

	return (
		<div className={styles.explorerShell}>
			{title && (
				<div className={styles.sectionTitleRow}>
					<h4 className={styles.sectionTitle}>{title}</h4>
					<span className={styles.resultCount}>{t.showingCount(filteredEvents.length, scopedEvents.length)}</span>
				</div>
			)}

			{searchable && (
				<div className={styles.toolbar}>
					<div className={styles.toolbarTopRow}>
						<div className={styles.searchBox}>
							<Search size={15} className={styles.searchIcon} aria-hidden="true" />
							<input
								type="search"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								placeholder={t.searchPlaceholder}
								aria-label={t.searchPlaceholder}
								className={styles.searchInput}
							/>
							{query && (
								<button
									type="button"
									className={styles.searchClearBtn}
									aria-label={t.clearFilters}
									onClick={() => setQuery("")}
								>
									<X size={13} aria-hidden="true" />
								</button>
							)}
						</div>

						<select
							value={domainFilter}
							onChange={(e) => setDomainFilter(e.target.value)}
							aria-label={t.allDomains}
							className={styles.domainSelect}
						>
							<option value="all">{t.allDomains}</option>
							{availableDomains.map((dom) => (
								<option key={dom.id} value={dom.id}>
									{getDomainLabel(dom.id, loc)}
								</option>
							))}
						</select>

						<label className={styles.terminalToggle}>
							<input
								type="checkbox"
								checked={terminalOnly}
								onChange={(e) => setTerminalOnly(e.target.checked)}
								className={styles.terminalCheckbox}
							/>
							<span>{t.terminalOnly}</span>
						</label>
					</div>

					<div className={styles.toolbarBottomRow}>
						<div className={styles.pipelinePills} role="group" aria-label={t.pipelineFilterAria}>
							{[
								{ id: "all", label: t.allPipelines },
								{ id: "core_v2", label: getPipelineLabel("core_v2", loc, true) },
								{ id: "smart_access_v3", label: getPipelineLabel("smart_access_v3", loc, true) },
								{ id: "reports_b2c_v3", label: getPipelineLabel("reports_b2c_v3", loc, true) },
							].map((p) => (
								<button
									key={p.id}
									type="button"
									className={`${styles.pipelinePill} ${pipelineFilter === p.id ? styles.pipelinePillActive : ""}`}
									onClick={() => {
										setPipelineFilter(p.id);
										setDomainFilter("all");
									}}
								>
									{p.label}
								</button>
							))}
						</div>

						<div style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
							<span className={styles.resultCount}>
								{t.showingCount(filteredEvents.length, scopedEvents.length)}
							</span>
							{hasActiveFilters && (
								<button
									type="button"
									className={styles.resetFiltersBtn}
									onClick={() => {
										setQuery("");
										setPipelineFilter("all");
										setDomainFilter("all");
										setTerminalOnly(false);
									}}
								>
									{t.clearFilters}
								</button>
							)}
						</div>
					</div>
				</div>
			)}

			<div
				tabIndex={0}
				role="region"
				aria-label={title ? `${title} — ${t.tableAria}` : t.tableAria}
				className={styles.tableWrapper}
			>
				{filteredEvents.length === 0 ? (
					<div className={styles.emptyState}>{t.noMatches}</div>
				) : (
					<table className={styles.eventTable}>
						<thead>
							<tr>
								{showStepColumn && <th scope="col">{t.colStep}</th>}
								<th scope="col">{t.colEvent}</th>
								<th scope="col">{t.colSummary}</th>
								<th scope="col">{t.colMeta}</th>
								<th scope="col">{t.colAction}</th>
							</tr>
						</thead>
						<tbody>
							{filteredEvents.map((ev) => {
								const pipelineMeta = catalog.pipelines[ev.pipeline];
								const isSigned = ev.domain !== "smart_reports";
								return (
									<tr key={ev.id} onClick={() => openEvent(ev)}>
										{showStepColumn && (
											<td className={styles.stepCell} data-label={t.colStep}>
												{ev.stepOrder || "—"}
											</td>
										)}
										<th scope="row" className={styles.eventNameCell}>
											<button
												type="button"
												className={styles.eventNameButton}
												onClick={(e) => {
													e.stopPropagation();
													openEvent(ev);
												}}
											>
												<code className={styles.eventCode}>
													{showStepColumn && ev.flowPrefixed ? ev.suffix : ev.fullType}
												</code>
												{showStepColumn && ev.flowPrefixed && (
													<span className={styles.resultCount}>{ev.fullType}</span>
												)}
											</button>
										</th>
										<td className={styles.summaryCell} data-label={t.colSummary}>
											{pickText(ev.summary, loc)}
										</td>
										<td className={styles.badgesCell} data-label={t.colMeta}>
											<div className={styles.badgeCluster}>
												<span className={`${styles.badge} ${getSeverityBadgeClass(ev.severity)}`}>
													{getSeverityLabel(ev.severity, loc)}
												</span>
												{searchable && (
													<span className={`${styles.badge} ${styles.badgePipeline}`}>
														{getPipelineLabel(ev.pipeline, loc, true)}
													</span>
												)}
												{ev.isTerminal && (
													<span className={`${styles.badge} ${styles.badgeTerminal}`}>
														{t.terminalBadge}
													</span>
												)}
												{ev.triggersRetentionPurge && (
													<span className={`${styles.badge} ${styles.badgePurge}`}>
														{t.purgeBadge}
													</span>
												)}
												{!searchable && isSigned && !ev.triggersRetentionPurge && (
													<span className={`${styles.badge} ${styles.badgeNeutral}`}>
														{t.signedBadge}
													</span>
												)}
											</div>
										</td>
										<td className={styles.actionCell}>
											<span className={styles.inspectAffordance}>
												{t.inspect}
												<ChevronRight size={13} aria-hidden="true" />
											</span>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				)}
			</div>

			<WebhookEventDrawer
				event={selectedEvent}
				eventsList={filteredEvents}
				locale={loc}
				onClose={closeEvent}
				onSelectEvent={openEvent}
			/>
		</div>
	);
}

/**
 * Compact interactive action strip rendered at the top of standalone generated event MDX pages.
 */
export function WebhookEventPageHeader({ eventId, locale = "en" }) {
	const loc = normalizeLocale(locale);
	const t = COPY[loc] || COPY.en;
	const event = EVENTS_BY_ID.get(eventId);
	const { copiedKey, copy } = useCopyFlag();

	if (!event) return null;

	const allEventsHref = supportedEventsUrl(loc);
	const relatedNext = (event.lifecycle?.next || []).map((id) => EVENTS_BY_ID.get(id)).filter(Boolean);

	return (
		<div className={styles.pageHeaderCard}>
			<div className={styles.pageHeaderTop}>
				<div className={styles.pageHeaderBadges}>
					<button
						type="button"
						className={styles.drawerTypeBadge}
						title={t.copyType}
						onClick={() => copy("type", event.fullType)}
					>
						<span>{event.fullType}</span>
						{copiedKey === "type" ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
					</button>
					<span className={`${styles.badge} ${styles.badgePipeline}`}>
						{getPipelineLabel(event.pipeline, loc, true)}
					</span>
					<span className={`${styles.badge} ${styles.badgeNeutral}`}>
						{getDomainLabel(event.domain, loc)}
					</span>
					<span className={`${styles.badge} ${getSeverityBadgeClass(event.severity)}`}>
						{getSeverityLabel(event.severity, loc)}
					</span>
					{event.isTerminal && (
						<span className={`${styles.badge} ${styles.badgeTerminal}`}>{t.terminalBadge}</span>
					)}
					{event.triggersRetentionPurge && (
						<span className={`${styles.badge} ${styles.badgePurge}`}>{t.purgeBadge}</span>
					)}
				</div>

				<div className={styles.pageHeaderActions}>
					<button
						type="button"
						className={styles.primaryActionBtn}
						onClick={() => copy("ai", buildAiMarkdownContract(event, loc))}
					>
						{copiedKey === "ai" ? <Check size={14} aria-hidden="true" /> : <Sparkles size={14} aria-hidden="true" />}
						{copiedKey === "ai" ? t.copiedAi : t.copyForAi}
					</button>
					<Link to={allEventsHref} className={styles.secondaryActionBtn}>
						{t.allEventsLink}
					</Link>
				</div>
			</div>

			{relatedNext.length > 0 && (
				<div className={styles.lifecycleRow}>
					<span className={styles.lifecycleLabel}>{t.possibleNext}</span>
					{relatedNext.map((rel) => (
						<Link key={rel.id} to={eventPageUrl(rel, loc)} className={styles.lifecyclePill}>
							{rel.fullType}
						</Link>
					))}
				</div>
			)}
		</div>
	);
}

export default WebhookEventTable;
