import React, { useState, useCallback } from "react";
import { ChevronDown, ChevronRight, Check } from "lucide-react";
import styles from "./styles.module.css";

const WORKBENCH_LOCALE_PREFIXES = [
	["/verifik-es/", "es"],
	["/verifik-fr/", "fr"],
	["/verifik-pt/", "pt"],
	["/verifik-ko/", "ko"],
	["/verifik-ja/", "ja"],
	["/verifik-zh/", "zh-CN"],
];

export function detectWorkbenchLocale(pathname = "") {
	const p = String(pathname || "");
	for (const [prefix, locale] of WORKBENCH_LOCALE_PREFIXES) {
		if (p.startsWith(prefix)) return locale;
	}
	return "en";
}

const WORKBENCH_I18N = {
	en: {
		copyEndpointUrl: "Copy endpoint URL",
		copiedUrl: "Copied URL!",
		copyAiPrompt: "Copy AI Prompt",
		copyAiPromptTitle: "Copy endpoint-specific AI integration prompt with schema and MCP safety rules",
		promptCopied: "Prompt Copied",
		tryIt: "Try it",
		headers: "Headers",
		pathParameters: "Path Parameters",
		queryParameters: "Query Parameters",
		bodyParameters: "Body Parameters",
		request: "Request",
		response: "Response",
		copy: "Copy",
		copied: "Copied",
		copyJson: "Copy JSON",
		hideHeaders: "Hide headers",
		required: "Required",
		requiredShort: "req",
		conditional: "Conditional",
		optional: "Optional",
		allowed: "Allowed",
		defaultLabel: "Default",
		example: "Example",
		clickToCopy: "Click to copy value",
		show: "Show",
		hide: "Hide",
		property: "property",
		properties: "properties",
		requestLanguageAria: "Request code language",
		responseStatusAria: "Response status examples",
		simulatedMode: "Simulated (0 credits)",
		liveMode: "Live API",
		sendSimulated: "Send (Simulated)",
		sendLive: "Send Live Request",
		sending: "Sending…",
		formTab: "Form",
		jsonTab: "JSON",
		reset: "Reset",
		simulatedOutcome: "Simulated outcome",
		liveApiNotice: "In-memory only · Live calls to api.verifik.co may consume credits",
		tokenPlaceholder: "Paste your VERIFIK_TOKEN (Bearer JWT) — never saved to storage",
		tokenRequiredTitle: "Enter a VERIFIK_TOKEN to send a live request",
		tokenAria: "Verifik Bearer Token",
		closePlayground: "Close Try It playground",
		executionModeAria: "Execution mode",
		inputModeAria: "Input mode",
		jsonBodyFields: "JSON Body Fields",
		rawJsonBody: "Raw JSON Request Body",
		queryParamsJson: "Query Parameters (JSON Object)",
		rawJsonAria: "Raw JSON payload editor",
		noConfigurableParams: "This endpoint takes no configurable request parameters.",
		omitOption: "— omit —",
		simulatedTag: "Simulated",
		liveTag: "Live",
		emptyResponsePrefix: "Click",
		emptyResponseSuffix: "above to inspect the verified Verifik JSON response.",
		corsTitle: "Browser CORS / Network restriction:",
		corsBody:
			"Verifik APIs are designed for server-to-server execution so your Bearer token never touches a browser. Run the exact request directly from your terminal instead:",
		copyCurlTerminal: "Copy cURL for Terminal",
		copiedCurl: "Copied cURL!",
		rootJsonError: "Root payload must be a JSON object.",
		invalidJsonError: "Invalid JSON syntax",
	},
	es: {
		copyEndpointUrl: "Copiar URL del endpoint",
		copiedUrl: "¡URL copiada!",
		copyAiPrompt: "Copiar Prompt IA",
		copyAiPromptTitle: "Copia un prompt de integración IA específico para este endpoint con esquema y reglas MCP",
		promptCopied: "Prompt copiado",
		tryIt: "Probar",
		headers: "Encabezados",
		pathParameters: "Parámetros de ruta",
		queryParameters: "Parámetros de consulta",
		bodyParameters: "Parámetros del cuerpo",
		request: "Solicitud",
		response: "Respuesta",
		copy: "Copiar",
		copied: "Copiado",
		copyJson: "Copiar JSON",
		hideHeaders: "Ocultar encabezados",
		required: "Requerido",
		requiredShort: "req",
		conditional: "Condicional",
		optional: "Opcional",
		allowed: "Permitidos",
		defaultLabel: "Por defecto",
		example: "Ejemplo",
		clickToCopy: "Clic para copiar el valor",
		show: "Mostrar",
		hide: "Ocultar",
		property: "propiedad",
		properties: "propiedades",
		requestLanguageAria: "Lenguaje del código de solicitud",
		responseStatusAria: "Ejemplos de respuesta por código de estado",
		simulatedMode: "Simulado (0 créditos)",
		liveMode: "API en vivo",
		sendSimulated: "Enviar (Simulado)",
		sendLive: "Enviar solicitud en vivo",
		sending: "Enviando…",
		formTab: "Formulario",
		jsonTab: "JSON",
		reset: "Restablecer",
		simulatedOutcome: "Resultado simulado",
		liveApiNotice: "Solo en memoria · Las llamadas en vivo a api.verifik.co pueden consumir créditos",
		tokenPlaceholder: "Pega tu VERIFIK_TOKEN (Bearer JWT) — nunca se guarda en el navegador",
		tokenRequiredTitle: "Ingresa un VERIFIK_TOKEN para enviar una solicitud en vivo",
		tokenAria: "Token Bearer de Verifik",
		closePlayground: "Cerrar panel de pruebas",
		executionModeAria: "Modo de ejecución",
		inputModeAria: "Modo de entrada",
		jsonBodyFields: "Campos del cuerpo JSON",
		rawJsonBody: "Cuerpo JSON sin procesar",
		queryParamsJson: "Parámetros de consulta (objeto JSON)",
		rawJsonAria: "Editor JSON sin procesar",
		noConfigurableParams: "Este endpoint no requiere parámetros configurables.",
		omitOption: "— omitir —",
		simulatedTag: "Simulado",
		liveTag: "En vivo",
		emptyResponsePrefix: "Haz clic en",
		emptyResponseSuffix: "arriba para inspeccionar la respuesta JSON verificada de Verifik.",
		corsTitle: "Restricción CORS / red del navegador:",
		corsBody:
			"Las APIs de Verifik están diseñadas para ejecutarse servidor a servidor para proteger tu token Bearer. Ejecuta la solicitud exacta desde tu terminal:",
		copyCurlTerminal: "Copiar cURL para terminal",
		copiedCurl: "¡cURL copiado!",
		rootJsonError: "El payload raíz debe ser un objeto JSON.",
		invalidJsonError: "Sintaxis JSON inválida",
	},
	fr: {
		copyEndpointUrl: "Copier l'URL de l'endpoint",
		copiedUrl: "URL copiée !",
		copyAiPrompt: "Copier Prompt IA",
		copyAiPromptTitle: "Copier un prompt d'intégration IA spécifique à cet endpoint avec schéma et règles MCP",
		promptCopied: "Prompt copié",
		tryIt: "Essayer",
		headers: "En-têtes",
		pathParameters: "Paramètres de chemin",
		queryParameters: "Paramètres de requête",
		bodyParameters: "Paramètres du corps",
		request: "Requête",
		response: "Réponse",
		copy: "Copier",
		copied: "Copié",
		copyJson: "Copier JSON",
		hideHeaders: "Masquer les en-têtes",
		required: "Requis",
		requiredShort: "req",
		conditional: "Conditionnel",
		optional: "Optionnel",
		allowed: "Autorisés",
		defaultLabel: "Par défaut",
		example: "Exemple",
		clickToCopy: "Cliquer pour copier la valeur",
		show: "Afficher",
		hide: "Masquer",
		property: "propriété",
		properties: "propriétés",
		requestLanguageAria: "Langage de code de requête",
		responseStatusAria: "Exemples de statut de réponse",
		simulatedMode: "Simulé (0 crédit)",
		liveMode: "API en direct",
		sendSimulated: "Envoyer (Simulé)",
		sendLive: "Envoyer requête en direct",
		sending: "Envoi…",
		formTab: "Formulaire",
		jsonTab: "JSON",
		reset: "Réinitialiser",
		simulatedOutcome: "Résultat simulé",
		liveApiNotice: "En mémoire uniquement · Les appels en direct à api.verifik.co peuvent consommer des crédits",
		tokenPlaceholder: "Collez votre VERIFIK_TOKEN (Bearer JWT) — jamais enregistré",
		tokenRequiredTitle: "Saisissez un VERIFIK_TOKEN pour envoyer une requête en direct",
		tokenAria: "Jeton Bearer Verifik",
		closePlayground: "Fermer l'espace de test",
		executionModeAria: "Mode d'exécution",
		inputModeAria: "Mode de saisie",
		jsonBodyFields: "Champs du corps JSON",
		rawJsonBody: "Corps JSON brut",
		queryParamsJson: "Paramètres de requête (objet JSON)",
		rawJsonAria: "Éditeur JSON brut",
		noConfigurableParams: "Cet endpoint ne nécessite aucun paramètre configurable.",
		omitOption: "— omettre —",
		simulatedTag: "Simulé",
		liveTag: "En direct",
		emptyResponsePrefix: "Cliquez sur",
		emptyResponseSuffix: "ci-dessus pour inspecter la réponse JSON certifiée de Verifik.",
		corsTitle: "Restriction CORS / réseau du navigateur :",
		corsBody:
			"Les APIs Verifik sont conçues pour une exécution serveur à serveur afin que votre jeton Bearer ne transite jamais par un navigateur. Exécutez cette requête depuis votre terminal :",
		copyCurlTerminal: "Copier cURL pour le terminal",
		copiedCurl: "cURL copié !",
		rootJsonError: "La charge utile racine doit être un objet JSON.",
		invalidJsonError: "Syntaxe JSON invalide",
	},
	pt: {
		copyEndpointUrl: "Copiar URL do endpoint",
		copiedUrl: "URL copiada!",
		copyAiPrompt: "Copiar Prompt IA",
		copyAiPromptTitle: "Copiar prompt de integração IA específico deste endpoint com esquema e regras MCP",
		promptCopied: "Prompt copiado",
		tryIt: "Testar",
		headers: "Cabeçalhos",
		pathParameters: "Parâmetros de caminho",
		queryParameters: "Parâmetros de consulta",
		bodyParameters: "Parâmetros do corpo",
		request: "Requisição",
		response: "Resposta",
		copy: "Copiar",
		copied: "Copiado",
		copyJson: "Copiar JSON",
		hideHeaders: "Ocultar cabeçalhos",
		required: "Obrigatório",
		requiredShort: "obrig",
		conditional: "Condicional",
		optional: "Opcional",
		allowed: "Permitidos",
		defaultLabel: "Padrão",
		example: "Exemplo",
		clickToCopy: "Clique para copiar o valor",
		show: "Mostrar",
		hide: "Ocultar",
		property: "propriedade",
		properties: "propriedades",
		requestLanguageAria: "Linguagem do código da requisição",
		responseStatusAria: "Exemplos de status de resposta",
		simulatedMode: "Simulado (0 créditos)",
		liveMode: "API ao vivo",
		sendSimulated: "Enviar (Simulado)",
		sendLive: "Enviar requisição ao vivo",
		sending: "Enviando…",
		formTab: "Formulário",
		jsonTab: "JSON",
		reset: "Redefinir",
		simulatedOutcome: "Resultado simulado",
		liveApiNotice: "Apenas em memória · Chamadas ao vivo para api.verifik.co podem consumir créditos",
		tokenPlaceholder: "Cole seu VERIFIK_TOKEN (Bearer JWT) — nunca salvo no navegador",
		tokenRequiredTitle: "Insira um VERIFIK_TOKEN para enviar uma requisição ao vivo",
		tokenAria: "Token Bearer da Verifik",
		closePlayground: "Fechar playground de teste",
		executionModeAria: "Modo de execução",
		inputModeAria: "Modo de entrada",
		jsonBodyFields: "Campos do corpo JSON",
		rawJsonBody: "Corpo JSON bruto",
		queryParamsJson: "Parâmetros de consulta (objeto JSON)",
		rawJsonAria: "Editor de payload JSON bruto",
		noConfigurableParams: "Este endpoint não possui parâmetros configuráveis.",
		omitOption: "— omitir —",
		simulatedTag: "Simulado",
		liveTag: "Ao vivo",
		emptyResponsePrefix: "Clique em",
		emptyResponseSuffix: "acima para inspecionar a resposta JSON verificada da Verifik.",
		corsTitle: "Restrição CORS / rede do navegador:",
		corsBody:
			"As APIs da Verifik foram projetadas para execução servidor-servidor para proteger seu token Bearer. Execute a requisição exata diretamente no terminal:",
		copyCurlTerminal: "Copiar cURL para terminal",
		copiedCurl: "cURL copiado!",
		rootJsonError: "O payload raiz deve ser um objeto JSON.",
		invalidJsonError: "Sintaxe JSON inválida",
	},
	ko: {
		copyEndpointUrl: "엔드포인트 URL 복사",
		copiedUrl: "URL 복사됨!",
		copyAiPrompt: "AI 프롬프트 복사",
		copyAiPromptTitle: "스키마와 MCP 안전 규칙이 포함된 엔드포인트 전용 AI 통합 프롬프트 복사",
		promptCopied: "프롬프트 복사됨",
		tryIt: "테스트",
		headers: "헤더",
		pathParameters: "경로 파라미터",
		queryParameters: "쿼리 파라미터",
		bodyParameters: "본문 파라미터",
		request: "요청",
		response: "응답",
		copy: "복사",
		copied: "복사됨",
		copyJson: "JSON 복사",
		hideHeaders: "헤더 숨기기",
		required: "필수",
		requiredShort: "필수",
		conditional: "조건부",
		optional: "선택",
		allowed: "허용값",
		defaultLabel: "기본값",
		example: "예시",
		clickToCopy: "클릭하여 값 복사",
		show: "표시",
		hide: "숨기기",
		property: "속성",
		properties: "속성",
		requestLanguageAria: "요청 코드 언어",
		responseStatusAria: "응답 상태 예시",
		simulatedMode: "시뮬레이션 (0 크레딧)",
		liveMode: "실제 API",
		sendSimulated: "전송 (시뮬레이션)",
		sendLive: "실제 요청 전송",
		sending: "전송 중…",
		formTab: "폼",
		jsonTab: "JSON",
		reset: "초기화",
		simulatedOutcome: "시뮬레이션 결과",
		liveApiNotice: "메모리에만 유지 · api.verifik.co 실제 호출 시 크레딧이 차감될 수 있습니다",
		tokenPlaceholder: "VERIFIK_TOKEN (Bearer JWT) 붙여넣기 — 저장소에 저장되지 않음",
		tokenRequiredTitle: "실제 요청을 보내려면 VERIFIK_TOKEN을 입력하세요",
		tokenAria: "Verifik Bearer 토큰",
		closePlayground: "테스트 패널 닫기",
		executionModeAria: "실행 모드",
		inputModeAria: "입력 모드",
		jsonBodyFields: "JSON 본문 필드",
		rawJsonBody: "원시 JSON 요청 본문",
		queryParamsJson: "쿼리 파라미터 (JSON 객체)",
		rawJsonAria: "원시 JSON 편집기",
		noConfigurableParams: "이 엔드포인트에는 설정 가능한 요청 파라미터가 없습니다.",
		omitOption: "— 생략 —",
		simulatedTag: "시뮬레이션",
		liveTag: "실제",
		emptyResponsePrefix: "위의",
		emptyResponseSuffix: "버튼을 클릭하여 검증된 Verifik JSON 응답을 확인하세요.",
		corsTitle: "브라우저 CORS / 네트워크 제한:",
		corsBody:
			"Verifik API는 Bearer 토큰 보호를 위해 서버 간 호출용으로 설계되었습니다. 터미널에서 동일한 요청을 직접 실행하세요:",
		copyCurlTerminal: "터미널용 cURL 복사",
		copiedCurl: "cURL 복사됨!",
		rootJsonError: "루트 페이로드는 JSON 객체여야 합니다.",
		invalidJsonError: "잘못된 JSON 구문입니다",
	},
	ja: {
		copyEndpointUrl: "エンドポイント URL をコピー",
		copiedUrl: "URL をコピーしました",
		copyAiPrompt: "AI プロンプトをコピー",
		copyAiPromptTitle: "スキーマと MCP 安全ルールを含むエンドポイント専用の AI 統合プロンプトをコピー",
		promptCopied: "プロンプトをコピー済み",
		tryIt: "試す",
		headers: "ヘッダー",
		pathParameters: "パスパラメータ",
		queryParameters: "クエリパラメータ",
		bodyParameters: "ボディパラメータ",
		request: "リクエスト",
		response: "レスポンス",
		copy: "コピー",
		copied: "コピー済み",
		copyJson: "JSON をコピー",
		hideHeaders: "ヘッダーを隠す",
		required: "必須",
		requiredShort: "必須",
		conditional: "条件付き",
		optional: "任意",
		allowed: "許可値",
		defaultLabel: "デフォルト",
		example: "例",
		clickToCopy: "クリックして値をコピー",
		show: "表示",
		hide: "非表示",
		property: "プロパティ",
		properties: "プロパティ",
		requestLanguageAria: "リクエストコード言語",
		responseStatusAria: "レスポンスステータス例",
		simulatedMode: "シミュレート (0 クレジット)",
		liveMode: "ライブ API",
		sendSimulated: "送信 (シミュレート)",
		sendLive: "ライブ送信",
		sending: "送信中…",
		formTab: "フォーム",
		jsonTab: "JSON",
		reset: "リセット",
		simulatedOutcome: "シミュレーション結果",
		liveApiNotice: "メモリ内のみ保持 · api.verifik.co への実呼び出しはクレジットを消費する場合があります",
		tokenPlaceholder: "VERIFIK_TOKEN (Bearer JWT) を貼り付け — ストレージに保存されません",
		tokenRequiredTitle: "ライブリクエストを送信するには VERIFIK_TOKEN を入力してください",
		tokenAria: "Verifik Bearer トークン",
		closePlayground: "テスト画面を閉じる",
		executionModeAria: "実行モード",
		inputModeAria: "入力モード",
		jsonBodyFields: "JSON ボディフィールド",
		rawJsonBody: "生 JSON リクエストボディ",
		queryParamsJson: "クエリパラメータ (JSON オブジェクト)",
		rawJsonAria: "生 JSON ペイロードエディタ",
		noConfigurableParams: "このエンドポイントには設定可能なパラメータはありません。",
		omitOption: "— 省略 —",
		simulatedTag: "シミュレート",
		liveTag: "ライブ",
		emptyResponsePrefix: "上の",
		emptyResponseSuffix: "をクリックして、検証済みの Verifik JSON レスポンスを確認してください。",
		corsTitle: "ブラウザの CORS / ネットワーク制限:",
		corsBody:
			"Verifik API は Bearer トークン保護のためサーバー間実行を前提に設計されています。ターミナルから直接実行してください:",
		copyCurlTerminal: "ターミナル用 cURL をコピー",
		copiedCurl: "cURL をコピーしました",
		rootJsonError: "ルートペイロードは JSON オブジェクトである必要があります。",
		invalidJsonError: "無効な JSON 構文です",
	},
	"zh-CN": {
		copyEndpointUrl: "复制接口 URL",
		copiedUrl: "已复制 URL",
		copyAiPrompt: "复制 AI 提示词",
		copyAiPromptTitle: "复制包含参数结构与 MCP 安全规则的接口专用 AI 集成提示词",
		promptCopied: "已复制提示词",
		tryIt: "在线测试",
		headers: "请求头",
		pathParameters: "路径参数",
		queryParameters: "查询参数",
		bodyParameters: "请求体参数",
		request: "请求",
		response: "响应",
		copy: "复制",
		copied: "已复制",
		copyJson: "复制 JSON",
		hideHeaders: "隐藏请求头",
		required: "必填",
		requiredShort: "必填",
		conditional: "条件必填",
		optional: "可选",
		allowed: "允许值",
		defaultLabel: "默认值",
		example: "示例",
		clickToCopy: "点击复制该值",
		show: "展开",
		hide: "收起",
		property: "个属性",
		properties: "个属性",
		requestLanguageAria: "请求代码语言",
		responseStatusAria: "响应状态示例",
		simulatedMode: "模拟模式（0 积分）",
		liveMode: "实时 API",
		sendSimulated: "发送（模拟）",
		sendLive: "发送实时请求",
		sending: "发送中…",
		formTab: "表单",
		jsonTab: "JSON",
		reset: "重置",
		simulatedOutcome: "模拟结果",
		liveApiNotice: "仅保存在内存中 · 向 api.verifik.co 发送实时请求可能会消耗积分",
		tokenPlaceholder: "粘贴您的 VERIFIK_TOKEN（Bearer JWT）— 不会保存到浏览器存储",
		tokenRequiredTitle: "请输入 VERIFIK_TOKEN 以发送实时请求",
		tokenAria: "Verifik Bearer 令牌",
		closePlayground: "关闭测试面板",
		executionModeAria: "执行模式",
		inputModeAria: "输入模式",
		jsonBodyFields: "JSON 请求体字段",
		rawJsonBody: "原始 JSON 请求体",
		queryParamsJson: "查询参数（JSON 对象）",
		rawJsonAria: "原始 JSON 编辑器",
		noConfigurableParams: "此接口无需可配置的请求参数。",
		omitOption: "— 省略 —",
		simulatedTag: "模拟",
		liveTag: "实时",
		emptyResponsePrefix: "点击上方",
		emptyResponseSuffix: "以查看已验证的 Verifik JSON 响应。",
		corsTitle: "浏览器 CORS / 网络限制：",
		corsBody:
			"Verifik API 专为服务端调用设计，以确保您的 Bearer 令牌不会暴露在浏览器中。请在终端中直接运行该请求：",
		copyCurlTerminal: "复制终端 cURL",
		copiedCurl: "已复制 cURL",
		rootJsonError: "根级负载必须是 JSON 对象。",
		invalidJsonError: "无效的 JSON 语法",
	},
};

export function getWorkbenchStrings(locale = "en") {
	return WORKBENCH_I18N[locale] || WORKBENCH_I18N.en;
}

export const WORKBENCH_LANGUAGES = [
	{ value: "curl", label: "cURL", prism: "bash" },
	{ value: "node", label: "Node.js (fetch)", prism: "javascript" },
	{ value: "python", label: "Python", prism: "python" },
	{ value: "go", label: "Go", prism: "go" },
	{ value: "php", label: "PHP", prism: "php" },
	{ value: "java", label: "Java", prism: "java" },
	{ value: "csharp", label: "C#", prism: "csharp" },
];

const LANG_ALIAS_MAP = new Map([
	["curl", "curl"],
	["bash", "curl"],
	["shell", "curl"],
	["node", "node"],
	["nodejs", "node"],
	["javascript", "node"],
	["js", "node"],
	["python", "python"],
	["py", "python"],
	["go", "go"],
	["golang", "go"],
	["php", "php"],
	["java", "java"],
	["csharp", "csharp"],
	["cs", "csharp"],
	["c#", "csharp"],
]);

export function normalizeLanguageKey(raw) {
	if (!raw || typeof raw !== "string") return "curl";
	return LANG_ALIAS_MAP.get(raw.toLowerCase()) || "curl";
}

export function buildRequestUrl({ baseUrl = "https://api.verifik.co", path = "", pathParams = {}, query = {} }) {
	const cleanBase = String(baseUrl || "https://api.verifik.co").replace(/\/+$/, "");
	let resolvedPath = String(path || "");

	Object.entries(pathParams || {}).forEach(([key, val]) => {
		if (val !== undefined && val !== null && String(val).trim() !== "") {
			resolvedPath = resolvedPath
				.replace(`{${key}}`, encodeURIComponent(String(val)))
				.replace(`:${key}`, encodeURIComponent(String(val)));
		}
	});

	if (resolvedPath && !resolvedPath.startsWith("/")) {
		resolvedPath = `/${resolvedPath}`;
	}

	const searchParams = new URLSearchParams();
	Object.entries(query || {}).forEach(([key, val]) => {
		if (val === undefined || val === null || val === "") return;
		if (Array.isArray(val)) {
			val.forEach((item) => searchParams.append(`${key}[]`, String(item)));
		} else {
			searchParams.append(key, String(val));
		}
	});

	const qs = searchParams.toString();
	return qs ? `${cleanBase}${resolvedPath}?${qs}` : `${cleanBase}${resolvedPath}`;
}

function escapeSingleQuoted(str) {
	return String(str).replace(/'/g, "'\\''");
}

function escapeDoubleQuoted(str) {
	return String(str).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function formatPythonLiteral(value, indent = 0) {
	const pad = " ".repeat(indent);
	const childPad = " ".repeat(indent + 4);
	if (value === null || value === undefined) return "None";
	if (typeof value === "boolean") return value ? "True" : "False";
	if (typeof value === "number") return String(value);
	if (typeof value === "string") return JSON.stringify(value);
	if (Array.isArray(value)) {
		if (value.length === 0) return "[]";
		const items = value.map((item) => `${childPad}${formatPythonLiteral(item, indent + 4)}`);
		return `[\n${items.join(",\n")}\n${pad}]`;
	}
	if (typeof value === "object") {
		const entries = Object.entries(value);
		if (entries.length === 0) return "{}";
		const lines = entries.map(
			([k, v]) => `${childPad}${JSON.stringify(k)}: ${formatPythonLiteral(v, indent + 4)}`
		);
		return `{\n${lines.join(",\n")}\n${pad}}`;
	}
	return JSON.stringify(value);
}

function formatPhpValue(value, indent = 0) {
	const pad = " ".repeat(indent);
	const childPad = " ".repeat(indent + 4);
	if (value === null || value === undefined) return "null";
	if (typeof value === "boolean") return value ? "true" : "false";
	if (typeof value === "number") return String(value);
	if (typeof value === "string") return `'${String(value).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
	if (Array.isArray(value)) {
		if (value.length === 0) return "[]";
		const items = value.map((item) => `${childPad}${formatPhpValue(item, indent + 4)}`);
		return `[\n${items.join(",\n")}\n${pad}]`;
	}
	if (typeof value === "object") {
		const entries = Object.entries(value);
		if (entries.length === 0) return "[]";
		const lines = entries.map(
			([k, v]) => `${childPad}'${String(k).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}' => ${formatPhpValue(v, indent + 4)}`
		);
		return `[\n${lines.join(",\n")}\n${pad}]`;
	}
	return "null";
}

function formatGoValue(value, indent = 1) {
	const pad = "\t".repeat(indent);
	const childPad = "\t".repeat(indent + 1);
	if (value === null || value === undefined) return "nil";
	if (typeof value === "boolean") return value ? "true" : "false";
	if (typeof value === "number") return String(value);
	if (typeof value === "string") return JSON.stringify(value);
	if (Array.isArray(value)) {
		if (value.length === 0) return "[]any{}";
		const allStrings = value.every((v) => typeof v === "string");
		const prefix = allStrings ? "[]string" : "[]any";
		const items = value.map((item) => formatGoValue(item, indent + 1));
		if (items.join(", ").length < 56) {
			return `${prefix}{${items.join(", ")}}`;
		}
		return `${prefix}{\n${items.map((it) => `${childPad}${it},`).join("\n")}\n${pad}}`;
	}
	if (typeof value === "object") {
		const entries = Object.entries(value);
		if (entries.length === 0) return "map[string]any{}";
		const lines = entries.map(
			([k, v]) => `${childPad}${JSON.stringify(k)}: ${formatGoValue(v, indent + 1)},`
		);
		return `map[string]any{\n${lines.join("\n")}\n${pad}}`;
	}
	return JSON.stringify(value);
}

export function generateCodeSnippet({
	language = "curl",
	method = "GET",
	baseUrl = "https://api.verifik.co",
	path = "",
	headers = [],
	pathParams = {},
	query = {},
	body = null,
	timeoutMs = null,
}) {
	const lang = normalizeLanguageKey(language);
	const upperMethod = String(method || "GET").toUpperCase();
	const hasBody =
		body !== null &&
		body !== undefined &&
		upperMethod !== "GET" &&
		upperMethod !== "HEAD" &&
		(typeof body !== "object" || Array.isArray(body) || Object.keys(body).length > 0);
	const fullUrl = buildRequestUrl({ baseUrl, path, pathParams, query });
	const baseEndpointUrl = buildRequestUrl({ baseUrl, path, pathParams, query: {} });
	const cleanQueryEntries = Object.entries(query || {}).filter(
		([, val]) => val !== undefined && val !== null && val !== ""
	);

	// Normalize headers map
	const headerEntries = [];
	const seenHeaderNames = new Set();
	const pushHeader = (name, value) => {
		const lower = name.toLowerCase();
		if (seenHeaderNames.has(lower)) return;
		seenHeaderNames.add(lower);
		headerEntries.push([name, value]);
	};

	if (Array.isArray(headers)) {
		headers.forEach((h) => {
			if (h && h.name) pushHeader(h.name, h.value || "");
		});
	} else if (headers && typeof headers === "object") {
		Object.entries(headers).forEach(([k, v]) => pushHeader(k, v));
	}

	if (hasBody && !seenHeaderNames.has("content-type")) {
		pushHeader("Content-Type", "application/json");
	}
	if (!hasBody && !seenHeaderNames.has("accept")) {
		pushHeader("Accept", "application/json");
	}
	if (!seenHeaderNames.has("authorization")) {
		pushHeader("Authorization", "Bearer $VERIFIK_TOKEN");
	}

	const isAuthHeader = (name) => name.toLowerCase() === "authorization";
	const timeoutSec = timeoutMs ? Math.max(1, Math.round(timeoutMs / 1000)) : 30;

	if (lang === "curl") {
		const lines = [`curl -X ${upperMethod} "${fullUrl}"`];
		headerEntries.forEach(([name, value]) => {
			const val = isAuthHeader(name) ? "Bearer $VERIFIK_TOKEN" : value;
			lines.push(`  -H "${name}: ${val}"`);
		});
		if (hasBody) {
			const jsonStr = typeof body === "string" ? body : JSON.stringify(body, null, 2);
			lines.push(`  -d '${escapeSingleQuoted(jsonStr)}'`);
		}
		return lines.join(" \\\n");
	}

	if (lang === "node") {
		const lines = [];
		if (cleanQueryEntries.length > 0) {
			lines.push("const params = new URLSearchParams({");
			cleanQueryEntries.forEach(([k, v]) => {
				lines.push(`  ${k}: ${JSON.stringify(String(v))},`);
			});
			lines.push("});\n");
		}
		const targetExpr =
			cleanQueryEntries.length > 0 ? `\`${baseEndpointUrl}?\${params}\`` : `"${fullUrl}"`;

		lines.push(`const response = await fetch(${targetExpr}, {`);
		lines.push(`  method: "${upperMethod}",`);
		lines.push("  headers: {");
		headerEntries.forEach(([name, value]) => {
			if (isAuthHeader(name)) {
				lines.push(`    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,`);
			} else {
				const keyExpr = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name) ? name : `"${name}"`;
				lines.push(`    ${keyExpr}: ${JSON.stringify(value)},`);
			}
		});
		lines.push("  },");
		if (hasBody) {
			const bodyStr = (typeof body === "string" ? body : JSON.stringify(body, null, 2))
				.split("\n")
				.map((l, idx) => (idx === 0 ? l : `  ${l}`))
				.join("\n");
			lines.push(typeof body === "string" ? `  body: ${JSON.stringify(body)},` : `  body: JSON.stringify(${bodyStr}),`);
		}
		if (timeoutMs) {
			lines.push(`  signal: AbortSignal.timeout(${timeoutMs}),`);
		}
		lines.push("});\n");
		lines.push("if (!response.ok) {");
		lines.push("  const err = await response.json();");
		lines.push("  throw new Error(`HTTP ${response.status}: ${err.code} - ${err.message}`);");
		lines.push("}\n");
		lines.push("const data = await response.json();");
		lines.push("console.log(data);");
		return lines.join("\n");
	}

	if (lang === "python") {
		const lines = ["import os", "import requests", ""];
		lines.push(`url = "${cleanQueryEntries.length > 0 ? baseEndpointUrl : fullUrl}"`);
		lines.push("headers = {");
		headerEntries.forEach(([name, value]) => {
			if (isAuthHeader(name)) {
				lines.push(`    "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",`);
			} else {
				lines.push(`    "${name}": ${JSON.stringify(value)},`);
			}
		});
		lines.push("}");

		if (cleanQueryEntries.length > 0) {
			lines.push("params = {");
			cleanQueryEntries.forEach(([k, v]) => {
				lines.push(`    ${JSON.stringify(k)}: ${JSON.stringify(String(v))},`);
			});
			lines.push("}");
		}

		if (hasBody) {
			lines.push(`payload = ${formatPythonLiteral(body, 0)}`);
		}

		lines.push("");
		const args = ["url", "headers=headers"];
		if (cleanQueryEntries.length > 0) args.push("params=params");
		if (hasBody) args.push("json=payload");
		args.push(`timeout=${timeoutSec}`);
		lines.push(`response = requests.${upperMethod.toLowerCase()}(${args.join(", ")})`);
		lines.push("response.raise_for_status()");
		lines.push("print(response.json())");
		return lines.join("\n");
	}

	if (lang === "go") {
		const imports = ['"fmt"', '"io"', '"net/http"', '"os"', '"time"'];
		if (hasBody) {
			imports.unshift('"bytes"', '"encoding/json"');
		}
		const lines = ["package main", "", "import (", ...imports.map((imp) => `\t${imp}`), ")", "", "func main() {"];
		if (hasBody) {
			lines.push(`\tpayload := ${formatGoValue(body, 1)}`);
			lines.push("\tbody, err := json.Marshal(payload)");
			lines.push("\tif err != nil {");
			lines.push("\t\tpanic(err)");
			lines.push("\t}");
			lines.push(`\treq, err := http.NewRequest("${upperMethod}", "${fullUrl}", bytes.NewReader(body))`);
		} else {
			lines.push(`\treq, err := http.NewRequest("${upperMethod}", "${fullUrl}", nil)`);
		}
		lines.push("\tif err != nil {");
		lines.push("\t\tpanic(err)");
		lines.push("\t}");
		headerEntries.forEach(([name, value]) => {
			if (isAuthHeader(name)) {
				lines.push(`\treq.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))`);
			} else {
				lines.push(`\treq.Header.Set("${name}", ${JSON.stringify(value)})`);
			}
		});
		lines.push("");
		lines.push(`\tclient := &http.Client{Timeout: ${timeoutSec} * time.Second}`);
		lines.push("\tresp, err := client.Do(req)");
		lines.push("\tif err != nil {");
		lines.push("\t\tpanic(err)");
		lines.push("\t}");
		lines.push("\tdefer resp.Body.Close()");
		lines.push("");
		lines.push("\tout, _ := io.ReadAll(resp.Body)");
		lines.push("\tfmt.Println(string(out))");
		lines.push("}");
		return lines.join("\n");
	}

	if (lang === "php") {
		const lines = ["<?php", `$ch = curl_init('${fullUrl}');`, "curl_setopt_array($ch, ["];
		if (upperMethod === "POST") {
			lines.push("    CURLOPT_POST => true,");
		} else if (upperMethod !== "GET") {
			lines.push(`    CURLOPT_CUSTOMREQUEST => '${upperMethod}',`);
		}
		lines.push("    CURLOPT_RETURNTRANSFER => true,");
		lines.push(`    CURLOPT_TIMEOUT => ${timeoutSec},`);
		lines.push("    CURLOPT_HTTPHEADER => [");
		headerEntries.forEach(([name, value]) => {
			if (isAuthHeader(name)) {
				lines.push("        'Authorization: Bearer ' . getenv('VERIFIK_TOKEN'),");
			} else {
				lines.push(`        '${name}: ${value}',`);
			}
		});
		lines.push("    ],");
		if (hasBody) {
			lines.push(`    CURLOPT_POSTFIELDS => json_encode(${formatPhpValue(body, 4)}),`);
		}
		lines.push("]);");
		lines.push("");
		lines.push("$response = curl_exec($ch);");
		lines.push("curl_close($ch);");
		lines.push("echo $response;");
		return lines.join("\n");
	}

	if (lang === "java") {
		const lines = [
			"import java.net.URI;",
			"import java.net.http.HttpClient;",
			"import java.net.http.HttpRequest;",
			"import java.net.http.HttpResponse;",
			"import java.time.Duration;",
			"",
			"HttpClient client = HttpClient.newBuilder()",
			`    .connectTimeout(Duration.ofSeconds(${timeoutSec}))`,
			"    .build();",
			"",
		];
		if (hasBody) {
			const jsonStr = typeof body === "string" ? body : JSON.stringify(body, null, 2);
			lines.push(`String payload = """`);
			jsonStr.split("\n").forEach((l) => lines.push(`    ${l}`));
			lines.push(`    """;`);
			lines.push("");
		}
		lines.push("HttpRequest request = HttpRequest.newBuilder()");
		lines.push(`    .uri(URI.create("${escapeDoubleQuoted(fullUrl)}"))`);
		lines.push(`    .timeout(Duration.ofSeconds(${timeoutSec}))`);
		if (hasBody) {
			lines.push(`    .method("${upperMethod}", HttpRequest.BodyPublishers.ofString(payload))`);
		} else {
			lines.push(`    .method("${upperMethod}", HttpRequest.BodyPublishers.noBody())`);
		}
		headerEntries.forEach(([name, value]) => {
			if (isAuthHeader(name)) {
				lines.push('    .header("Authorization", "Bearer " + System.getenv("VERIFIK_TOKEN"))');
			} else {
				lines.push(`    .header("${name}", ${JSON.stringify(value)})`);
			}
		});
		lines.push("    .build();");
		lines.push("");
		lines.push("HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());");
		lines.push("System.out.println(response.body());");
		return lines.join("\n");
	}

	// C#
	const lines = [
		"using System;",
		"using System.Net.Http;",
		"using System.Net.Http.Headers;",
		"using System.Text;",
		"",
		`using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(${timeoutSec}) };`,
		"client.DefaultRequestHeaders.Authorization =",
		'    new AuthenticationHeaderValue("Bearer", Environment.GetEnvironmentVariable("VERIFIK_TOKEN"));',
		"",
	];

	const methodMap = {
		GET: "HttpMethod.Get",
		POST: "HttpMethod.Post",
		PUT: "HttpMethod.Put",
		DELETE: "HttpMethod.Delete",
		PATCH: "HttpMethod.Patch",
	};
	const csMethod = methodMap[upperMethod] || `new HttpMethod("${upperMethod}")`;
	lines.push(`using var request = new HttpRequestMessage(${csMethod}, "${escapeDoubleQuoted(fullUrl)}");`);
	headerEntries.forEach(([name, value]) => {
		if (isAuthHeader(name) || name.toLowerCase() === "content-type") return;
		lines.push(`request.Headers.TryAddWithoutValidation("${name}", ${JSON.stringify(value)});`);
	});
	if (hasBody) {
		const rawJson = typeof body === "string" ? body : JSON.stringify(body, null, 2);
		lines.push('var json = """');
		rawJson.split("\n").forEach((l) => lines.push(l));
		lines.push('""";');
		lines.push('request.Content = new StringContent(json, Encoding.UTF8, "application/json");');
	}
	lines.push("");
	lines.push("using var response = await client.SendAsync(request);");
	lines.push("var content = await response.Content.ReadAsStringAsync();");
	lines.push("Console.WriteLine(content);");
	return lines.join("\n");
}

export function buildEndpointAiPrompt({
	title,
	method = "GET",
	baseUrl = "https://api.verifik.co",
	path = "",
	summary = "",
	headers = [],
	pathParams = [],
	queryParams = [],
	bodyParams = [],
	sampleQuery = {},
	sampleBody = null,
	responses = [],
	timeoutMs = null,
	aiNotes = [],
	mcpTool = null,
}) {
	const upperMethod = String(method || "GET").toUpperCase();
	const safePath = String(path || "");
	const fullUrl = `${String(baseUrl || "https://api.verifik.co").replace(/\/+$/, "")}${safePath.startsWith("/") ? safePath : `/${safePath}`}`;
	const lines = [
		`Integrate Verifik's "${title || `${upperMethod} ${safePath}`}" API endpoint into my backend.`,
		"",
		"## Endpoint",
		`- Method: ${upperMethod}`,
		`- URL: ${fullUrl}`,
	];
	if (summary) lines.push(`- Purpose: ${summary}`);
	if (timeoutMs) lines.push(`- Recommended client timeout: >= ${Math.round(timeoutMs / 1000)}s`);

	lines.push("", "## Required Headers");
	if (Array.isArray(headers) && headers.length > 0) {
		headers.forEach((h) => {
			if (!h || !h.name) return;
			lines.push(`- ${h.name}: ${h.value || ""}${h.required === false ? " (optional)" : " (required)"}`);
		});
	} else {
		lines.push("- Authorization: Bearer <VERIFIK_TOKEN> (server-side env var only)");
		lines.push(`- ${upperMethod === "GET" ? "Accept" : "Content-Type"}: application/json`);
	}

	const formatParams = (heading, list) => {
		if (!Array.isArray(list) || list.length === 0) return;
		lines.push("", `## ${heading}`);
		list.forEach((p) => {
			if (!p || !p.name) return;
			const reqTag = p.required === true ? "required" : p.required === "conditional" ? "conditional" : "optional";
			const enumPart = Array.isArray(p.enum) && p.enum.length ? ` | enum: ${p.enum.join(", ")}` : "";
			const defPart = p.default !== undefined ? ` | default: ${JSON.stringify(p.default)}` : "";
			lines.push(`- \`${p.name}\` (${p.type || "string"}, ${reqTag}${defPart}${enumPart}): ${p.description || ""}`);
		});
	};

	formatParams("Path Parameters", pathParams);
	formatParams("Query Parameters", queryParams);
	formatParams("JSON Body Parameters", bodyParams);

	if (upperMethod === "GET" && sampleQuery && Object.keys(sampleQuery).length > 0) {
		lines.push("", "## Sample Request URL", buildRequestUrl({ baseUrl, path: safePath, query: sampleQuery }));
	}
	if (upperMethod !== "GET" && sampleBody) {
		const bodyStr = typeof sampleBody === "string" ? sampleBody : JSON.stringify(sampleBody, null, 2);
		lines.push("", "## Sample JSON Request Body", "```json", bodyStr, "```");
	}

	const safeResponses = Array.isArray(responses) ? responses : [];
	const okResponse = safeResponses.find((r) => Number(r.status) >= 200 && Number(r.status) < 300) || safeResponses[0];
	if (okResponse && okResponse.body) {
		const respStr = typeof okResponse.body === "string" ? okResponse.body : JSON.stringify(okResponse.body, null, 2);
		lines.push(
			"",
			`## Sample Certified Response (${okResponse.label || okResponse.status})`,
			"```json",
			respStr,
			"```"
		);
	}

	if (Array.isArray(aiNotes) && aiNotes.length > 0) {
		lines.push("", "## Endpoint-Specific Notes");
		aiNotes.forEach((note) => lines.push(`- ${note}`));
	}

	lines.push(
		"",
		"## MCP & Credit Safety Rules (Important)",
		"- Keep `VERIFIK_TOKEN` strictly on the server (never expose in browser code or commit to git).",
		"- Before calling live paid Verifik endpoints or guessing additional parameters, use Verifik MCP (`https://mcp.verifik.co/mcp` or `npx -y @verifik/mcp`): call `verifik_list_catalog` and `verifik_get_feature` (both free) to verify live schemas and credit costs."
	);
	if (mcpTool) {
		lines.push(`- Equivalent MCP tool: \`${mcpTool}\`.`);
	}
	lines.push(
		"- Ask for explicit human confirmation before executing live credit-consuming requests; use mocked fixtures for automated tests."
	);

	return lines.join("\n");
}

function renderInlineCodeOnly(text) {
	const parts = text.split(/(`[^`]+`)/g);
	return parts.map((seg, idx) => {
		if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
			return (
				<code key={idx} className={styles.inlineCode}>
					{seg.slice(1, -1)}
				</code>
			);
		}
		return <React.Fragment key={idx}>{seg}</React.Fragment>;
	});
}

function renderInlineMarkdown(text) {
	if (!text || typeof text !== "string") return text;
	// Lightweight safe inline parser supporting **bold** (including **`code`**) and `code`
	const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
	return tokens.map((part, idx) => {
		if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
			return <strong key={idx}>{renderInlineCodeOnly(part.slice(2, -2))}</strong>;
		}
		if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
			return (
				<code key={idx} className={styles.inlineCode}>
					{part.slice(1, -1)}
				</code>
			);
		}
		return <React.Fragment key={idx}>{part}</React.Fragment>;
	});
}

function formatDefaultValue(val) {
	if (typeof val === "string") return `"${val}"`;
	return String(val);
}

function SchemaNode({ param, depth = 0, t }) {
	const hasChildren = Array.isArray(param?.children) && param.children.length > 0;
	const [expanded, setExpanded] = useState(Boolean(param?.defaultExpanded));
	const [copiedEnum, setCopiedEnum] = useState(null);

	const handleCopyEnum = useCallback((val) => {
		if (typeof navigator !== "undefined" && navigator.clipboard) {
			navigator.clipboard.writeText(String(val)).catch(() => {});
		}
		setCopiedEnum(val);
		window.setTimeout(() => {
			setCopiedEnum((prev) => (prev === val ? null : prev));
		}, 1200);
	}, []);

	if (!param) return null;

	const reqKind =
		param.required === true
			? "required"
			: param.required === "conditional"
				? "conditional"
				: "optional";

	const reqClass =
		reqKind === "required"
			? styles.reqRequired
			: reqKind === "conditional"
				? styles.reqConditional
				: styles.reqOptional;

	const reqLabel =
		reqKind === "required"
			? t.required
			: reqKind === "conditional"
				? t.conditional
				: t.optional;

	return (
		<li className={styles.schemaItem}>
			<div className={styles.schemaRowTop}>
				<code className={styles.paramName}>{param.name}</code>
				{param.type && <span className={styles.paramType}>{param.type}</span>}
				<span className={`${styles.reqPill} ${reqClass}`}>{reqLabel}</span>
				{param.default !== undefined && (
					<span className={styles.defaultChip}>
						{t.defaultLabel}: {formatDefaultValue(param.default)}
					</span>
				)}
				{param.value && <code className={styles.headerValCode}>{param.value}</code>}
			</div>

			{param.description && (
				<p className={styles.paramDesc}>{renderInlineMarkdown(param.description)}</p>
			)}

			{Array.isArray(param.enum) && param.enum.length > 0 && (
				<div className={styles.enumRow}>
					<span className={styles.enumLabel}>{t.allowed}:</span>
					{param.enum.map((val, idx) => {
						const isCopied = copiedEnum === val;
						return (
							<button
								key={`${String(val)}-${idx}`}
								type="button"
								className={styles.enumChip}
								onClick={() => handleCopyEnum(val)}
								title={t.clickToCopy}
							>
								{isCopied ? (
									<>
										<Check size={11} style={{ marginRight: 3, verticalAlign: "middle" }} />
										{String(val)}
									</>
								) : (
									String(val)
								)}
							</button>
						);
					})}
				</div>
			)}

			{param.example !== undefined && param.example !== "" && (
				<div className={styles.exampleLine}>
					<span>{t.example}:</span>
					<code className={styles.inlineCode}>{String(param.example)}</code>
				</div>
			)}

			{hasChildren && (
				<>
					<button
						type="button"
						className={styles.expandBtn}
						onClick={() => setExpanded((prev) => !prev)}
						aria-expanded={expanded}
					>
						{expanded ? (
							<ChevronDown size={13} aria-hidden="true" />
						) : (
							<ChevronRight size={13} aria-hidden="true" />
						)}
						<span>
							{expanded ? t.hide : t.show} {param.children.length}{" "}
							{param.children.length === 1 ? t.property : t.properties}
						</span>
					</button>
					{expanded && (
						<ul className={styles.nestedList}>
							{param.children.map((child, idx) => (
								<SchemaNode
									key={`${child?.name || "child"}-${idx}`}
									param={child}
									depth={depth + 1}
									t={t}
								/>
							))}
						</ul>
					)}
				</>
			)}
		</li>
	);
}

export default function SchemaTree({ title, items = [], badgeText = null, footnote = null, t = null }) {
	const strings = t || getWorkbenchStrings("en");
	const safeItems = Array.isArray(items) ? items.filter(Boolean) : [];
	if (safeItems.length === 0) return null;

	return (
		<section className={styles.schemaSection} aria-label={title}>
			<div className={styles.schemaSectionHeader}>
				<h3 className={styles.schemaSectionTitle}>
					<span>{title}</span>
					<span className={styles.sectionCount}>{safeItems.length}</span>
				</h3>
				{badgeText && <span className={styles.contentTypeTag}>{badgeText}</span>}
			</div>
			<ul className={styles.schemaList}>
				{safeItems.map((param, idx) => (
					<SchemaNode key={`${param.name || "param"}-${idx}`} param={param} t={strings} />
				))}
			</ul>
			{footnote && <div className={styles.footnote}>{renderInlineMarkdown(footnote)}</div>}
		</section>
	);
}
