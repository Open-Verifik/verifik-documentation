import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import {
	AlertTriangle,
	Check,
	CheckCircle2,
	ChevronDown,
	ChevronUp,
	Clock,
	Copy,
	Cpu,
	ExternalLink,
	FileCheck2,
	Image as ImageIcon,
	Link2,
	Loader2,
	Play,
	Printer,
	ShieldAlert,
	Smartphone,
	Sparkles,
	Trash2,
	Upload,
	UserX,
	Zap,
} from "lucide-react";
import { useVerifikAuth } from "@site/src/context/VerifikAuthContext";
import { VerifikAuthBar } from "@site/src/components/VerifikConnectModal";
import styles from "./styles.module.css";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB client safety cap

const CALIBRATION_THRESHOLDS = {
	SOFT: 0.35,
	REGULAR: 0.5,
	HARD: 0.7,
};

const CALIBRATIONS = ["SOFT", "REGULAR", "HARD"];

const CHECKS = [
	{
		id: "screenReplay",
		label: "Screen Replay",
		flagKey: "validateScreenReplay",
		calKey: "screenReplayCalibration",
		probKey: "screenReplayProbability",
	},
	{
		id: "printedCopy",
		label: "Printed Copy",
		flagKey: "validatePrintedCopy",
		calKey: "printedCopyCalibration",
		probKey: "printedCopyProbability",
	},
	{
		id: "portraitSubstitution",
		label: "Portrait Substitution",
		flagKey: "validatePortraitSubstitution",
		calKey: "portraitSubstitutionCalibration",
		probKey: "portraitSubstitutionProbability",
	},
	{
		id: "digitalManipulation",
		label: "Digital Manipulation",
		flagKey: "validateDigitalManipulation",
		calKey: "digitalManipulationCalibration",
		probKey: "digitalManipulationProbability",
	},
];

const SCENARIOS = [
	{
		id: "genuine",
		title: "Genuine Physical ID",
		subtitle: "Natural card surface & intact portrait",
		Icon: FileCheck2,
		scores: {
			screenReplay: 0.9412,
			printedCopy: 0.8841,
			portraitSubstitution: 0.9688,
			digitalManipulation: 0.9521,
		},
		forensic: {
			summary:
				"Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
			suspiciousRegions: [],
			visualIndicators: [
				"Natural surface specular response",
				"Uniform typography and baseline alignment",
			],
		},
	},
	{
		id: "screen-replay",
		title: "Phone Screen Replay Attack",
		subtitle: "Captured off an OLED/LCD display",
		Icon: Smartphone,
		scores: {
			screenReplay: 0.085,
			printedCopy: 0.842,
			portraitSubstitution: 0.911,
			digitalManipulation: 0.887,
		},
		forensic: {
			summary:
				"Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
			suspiciousRegions: [
				{
					region: "Upper border",
					finding: "Visible LCD bezel and backlit glow",
					severity: "HIGH",
				},
				{
					region: "Card background",
					finding: "Repeating diagonal subpixel moire grid",
					severity: "HIGH",
				},
			],
			visualIndicators: [
				"LCD subpixel moire grid",
				"Monitor bezel visible at top edge",
			],
		},
	},
	{
		id: "printed-copy",
		title: "Printed Photocopy",
		subtitle: "Score 0.421 — fails REGULAR & HARD",
		Icon: Printer,
		scores: {
			screenReplay: 0.8934,
			printedCopy: 0.421,
			portraitSubstitution: 0.9025,
			digitalManipulation: 0.864,
		},
		forensic: {
			summary:
				"Matte paper fiber reflectance and CMYK halftone dot patterns across security Guilloche lines indicate a color laser printout rather than a laminated ID substrate.",
			suspiciousRegions: [
				{
					region: "Security background",
					finding: "CMYK halftone dot screening on fine microprint",
					severity: "HIGH",
				},
				{
					region: "Card perimeter",
					finding: "Hand-trimmed paper edge without polycarbonate thickness",
					severity: "MEDIUM",
				},
			],
			visualIndicators: [
				"Flat matte reflectance profile",
				"Halftone dot matrix visible in microtext",
			],
		},
	},
	{
		id: "swapped-portrait",
		title: "Swapped Portrait",
		subtitle: "Score 0.612 — caught by HARD calibration",
		Icon: UserX,
		scores: {
			screenReplay: 0.9215,
			printedCopy: 0.867,
			portraitSubstitution: 0.612,
			digitalManipulation: 0.748,
		},
		forensic: {
			summary:
				"Portrait region shows mismatched directional lighting, compressed edge halo along the shoulders, and noise-floor discontinuity relative to the surrounding card.",
			suspiciousRegions: [
				{
					region: "Portrait boundary",
					finding: "Sharp cut-out halo and mismatched ambient lighting",
					severity: "HIGH",
				},
				{
					region: "Security overlay",
					finding: "Holographic seal interrupted across portrait edge",
					severity: "MEDIUM",
				},
			],
			visualIndicators: [
				"Sensor noise mismatch in portrait crop",
				"Interrupted security watermark over face region",
			],
		},
	},
];

const COPY = {
	en: {
		title: "Document Liveness Simulator",
		simMode: "Simulated Lab (0 credits)",
		liveMode: "Live API (Real Check)",
		step1Sim: "1. Select a test document scenario",
		step1Live: "1. Connect your Verifik JWT & choose an ID document image",
		step2: "2. Configure anti-spoofing pipelines & calibration",
		uploadTab: "Upload Image",
		urlTab: "Image URL",
		dropPrompt: "Drop an ID document image here, or click to browse",
		dropSub: "JPEG, PNG, WebP, or HEIC · max 5 MB · converted to Base64 locally in your browser",
		removeImg: "Remove",
		urlPlaceholder: "https://cdn.verifik.co/sample-id-front.jpg",
		runLive: "Run Real Document Liveness",
		runningLive: "Running POST /v2/document-liveness...",
		needTokenHint: "Connect ai.verifik.co, sign in with Email OTP, or paste a JWT above to run a live check.",
		needImageHint: "Upload an ID document photo or enter an allowlisted HTTPS image URL.",
		needPipelineHint: "Enable at least one anti-spoofing pipeline below.",
		idleTitle: "Ready for a live Document Liveness check",
		idleBody: "Connect your Verifik session, add a document photo, and click Run Real Document Liveness to call POST https://api.verifik.co/v2/document-liveness.",
		reconnect: "Reconnect / Sign in",
		addCredits: "Add credits in Smart-Agent",
		expandJson: "Show full JSON response",
		collapseJson: "Collapse JSON response",
		copy: "Copy",
		copied: "Copied",
		fullRef: "Full endpoint reference →",
		sizeError: "Image exceeds the 5 MB browser upload limit. Please resize or compress it first.",
		typeError: "Please select an image file (JPEG, PNG, WebP, or HEIC).",
	},
	es: {
		title: "Simulador de Vivacidad de Documentos",
		simMode: "Laboratorio Simulado (0 créditos)",
		liveMode: "API en Vivo (Verificación Real)",
		step1Sim: "1. Selecciona un escenario de documento de prueba",
		step1Live: "1. Conecta tu JWT de Verifik y elige una imagen de documento",
		step2: "2. Configura los pipelines antisuplantación y la calibración",
		uploadTab: "Subir Imagen",
		urlTab: "URL de Imagen",
		dropPrompt: "Arrastra la foto de un documento aquí o haz clic para seleccionarla",
		dropSub: "JPEG, PNG, WebP o HEIC · máx. 5 MB · convertida a Base64 localmente en tu navegador",
		removeImg: "Quitar",
		urlPlaceholder: "https://cdn.verifik.co/sample-id-front.jpg",
		runLive: "Ejecutar Vivacidad de Documento Real",
		runningLive: "Ejecutando POST /v2/document-liveness...",
		needTokenHint: "Conecta ai.verifik.co, inicia sesión con Email OTP o pega un JWT arriba para ejecutar una llamada real.",
		needImageHint: "Sube una foto de documento o ingresa una URL HTTPS permitida.",
		needPipelineHint: "Activa al menos un pipeline antisuplantación.",
		idleTitle: "Listo para una validación real de Vivacidad de Documento",
		idleBody: "Conecta tu sesión de Verifik, carga una foto de documento y haz clic en Ejecutar Vivacidad de Documento Real.",
		reconnect: "Reconectar / Iniciar sesión",
		addCredits: "Agregar créditos en Smart-Agent",
		expandJson: "Mostrar JSON completo",
		collapseJson: "Ocultar JSON completo",
		copy: "Copiar",
		copied: "Copiado",
		fullRef: "Referencia completa del endpoint →",
		sizeError: "La imagen supera el límite de 5 MB. Comprímela antes de subirla.",
		typeError: "Selecciona un archivo de imagen válido (JPEG, PNG, WebP o HEIC).",
	},
	fr: {
		title: "Simulateur Document Liveness",
		simMode: "Labo simulé (0 crédit)",
		liveMode: "API en direct (Test réel)",
		step1Sim: "1. Sélectionnez un scénario de document",
		step1Live: "1. Connectez votre JWT Verifik et ajoutez une image de document",
		step2: "2. Configurez les pipelines anti-usurpation et la calibration",
		uploadTab: "Importer une image",
		urlTab: "URL d'image",
		dropPrompt: "Déposez une photo de pièce d'identité ici ou cliquez pour parcourir",
		dropSub: "JPEG, PNG, WebP ou HEIC · 5 Mo max · convertie en Base64 dans votre navigateur",
		removeImg: "Retirer",
		urlPlaceholder: "https://cdn.verifik.co/sample-id-front.jpg",
		runLive: "Exécuter Document Liveness réel",
		runningLive: "Appel POST /v2/document-liveness...",
		needTokenHint: "Connectez ai.verifik.co, connectez-vous par OTP e-mail ou collez un JWT ci-dessus.",
		needImageHint: "Importez une photo de document ou saisissez une URL HTTPS autorisée.",
		needPipelineHint: "Activez au moins un pipeline anti-usurpation.",
		idleTitle: "Prêt pour un contrôle Document Liveness réel",
		idleBody: "Connectez votre session Verifik, ajoutez une image et cliquez sur Exécuter Document Liveness réel.",
		reconnect: "Reconnecter / Se connecter",
		addCredits: "Ajouter des crédits dans Smart-Agent",
		expandJson: "Afficher le JSON complet",
		collapseJson: "Réduire le JSON",
		copy: "Copier",
		copied: "Copié",
		fullRef: "Référence complète de l'endpoint →",
		sizeError: "L'image dépasse la limite de 5 Mo.",
		typeError: "Veuillez sélectionner un fichier image valide.",
	},
	pt: {
		title: "Simulador Document Liveness",
		simMode: "Lab Simulado (0 créditos)",
		liveMode: "API ao Vivo (Teste Real)",
		step1Sim: "1. Selecione um cenário de documento",
		step1Live: "1. Conecte seu JWT Verifik e escolha uma imagem de documento",
		step2: "2. Configure pipelines antifraude e calibração",
		uploadTab: "Enviar Imagem",
		urlTab: "URL da Imagem",
		dropPrompt: "Arraste a foto de um documento aqui ou clique para escolher",
		dropSub: "JPEG, PNG, WebP ou HEIC · máx. 5 MB · convertida em Base64 localmente no navegador",
		removeImg: "Remover",
		urlPlaceholder: "https://cdn.verifik.co/sample-id-front.jpg",
		runLive: "Executar Document Liveness Real",
		runningLive: "Executando POST /v2/document-liveness...",
		needTokenHint: "Conecte ai.verifik.co, entre via Email OTP ou cole um JWT acima.",
		needImageHint: "Envie uma foto do documento ou informe uma URL HTTPS permitida.",
		needPipelineHint: "Ative pelo menos um pipeline antifraude.",
		idleTitle: "Pronto para verificação real de Document Liveness",
		idleBody: "Conecte sua sessão Verifik, envie uma imagem e clique em Executar Document Liveness Real.",
		reconnect: "Reconectar / Entrar",
		addCredits: "Adicionar créditos no Smart-Agent",
		expandJson: "Mostrar JSON completo",
		collapseJson: "Recolher JSON",
		copy: "Copiar",
		copied: "Copiado",
		fullRef: "Referência completa do endpoint →",
		sizeError: "A imagem excede o limite de 5 MB.",
		typeError: "Selecione um arquivo de imagem válido.",
	},
	ko: {
		title: "문서 진위 검증 시뮬레이터",
		simMode: "시뮬레이션 랩 (0 크레딧)",
		liveMode: "실시간 API (실제 검증)",
		step1Sim: "1. 테스트 문서 시나리오 선택",
		step1Live: "1. Verifik JWT 연결 및 신분증 이미지 선택",
		step2: "2. 위변조 방지 파이프라인 및 캘리브레이션 설정",
		uploadTab: "이미지 업로드",
		urlTab: "이미지 URL",
		dropPrompt: "여기에 신분증 이미지를 드래그하거나 클릭하여 업로드하세요",
		dropSub: "JPEG, PNG, WebP, HEIC · 최대 5 MB · 브라우저 내에서 로컬 Base64 변환",
		removeImg: "제거",
		urlPlaceholder: "https://cdn.verifik.co/sample-id-front.jpg",
		runLive: "실제 Document Liveness 실행",
		runningLive: "POST /v2/document-liveness 실행 중...",
		needTokenHint: "실제 호출을 위해 위에서 ai.verifik.co 연결, 이메일 OTP 로그인 또는 JWT 입력이 필요합니다.",
		needImageHint: "문서 이미지를 업로드하거나 허용된 HTTPS URL을 입력하세요.",
		needPipelineHint: "하나 이상의 위변조 방지 파이프라인을 활성화하세요.",
		idleTitle: "실시간 Document Liveness 실행 준비 완료",
		idleBody: "Verifik 세션을 연결하고 문서 이미지를 선택한 뒤 실행 버튼을 클릭하세요.",
		reconnect: "다시 연결 / 로그인",
		addCredits: "Smart-Agent에서 크레딧 충전",
		expandJson: "전체 JSON 응답 보기",
		collapseJson: "JSON 응답 접기",
		copy: "복사",
		copied: "복사됨",
		fullRef: "전체 엔드포인트 문서 →",
		sizeError: "이미지가 5 MB 업로드 제한을 초과합니다.",
		typeError: "유효한 이미지 파일을 선택하세요.",
	},
	ja: {
		title: "書類真贋判定シミュレーター",
		simMode: "シミュレーター (0 クレジット)",
		liveMode: "ライブ API (実リクエスト)",
		step1Sim: "1. テスト書類シナリオを選択",
		step1Live: "1. Verifik JWT を接続し書類画像を選択",
		step2: "2. なりすまし防止パイプラインと閾値を設定",
		uploadTab: "画像をアップロード",
		urlTab: "画像 URL",
		dropPrompt: "身分証画像をここにドロップ、またはクリックして選択",
		dropSub: "JPEG・PNG・WebP・HEIC · 最大 5 MB · ブラウザ内で Base64 変換",
		removeImg: "削除",
		urlPlaceholder: "https://cdn.verifik.co/sample-id-front.jpg",
		runLive: "実際の Document Liveness を実行",
		runningLive: "POST /v2/document-liveness を実行中...",
		needTokenHint: "ライブ実行するには上で ai.verifik.co 接続、メール OTP ログイン、または JWT 入力を行ってください。",
		needImageHint: "書類画像をアップロードするか許可済み HTTPS URL を入力してください。",
		needPipelineHint: "少なくとも 1 つのパイプラインを有効にしてください。",
		idleTitle: "ライブ Document Liveness の準備完了",
		idleBody: "Verifik セッションを接続し、画像を選択して実行ボタンを押してください。",
		reconnect: "再接続 / サインイン",
		addCredits: "Smart-Agent でクレジットを追加",
		expandJson: "JSON レスポンス全体を表示",
		collapseJson: "JSON を折りたたむ",
		copy: "コピー",
		copied: "コピー済み",
		fullRef: "エンドポイント詳細リファレンス →",
		sizeError: "画像サイズが 5 MB を超えています。",
		typeError: "有効な画像ファイルを選択してください。",
	},
	"zh-CN": {
		title: "证件防伪检测模拟器",
		simMode: "模拟实验室 (0 额度)",
		liveMode: "实时 API (真实调用)",
		step1Sim: "1. 选择测试证件场景",
		step1Live: "1. 连接 Verifik JWT 并选择证件照片",
		step2: "2. 配置防伪检测通道与阈值校准",
		uploadTab: "上传图片",
		urlTab: "图片 URL",
		dropPrompt: "将证件图片拖放至此，或点击选择文件",
		dropSub: "支持 JPEG、PNG、WebP、HEIC · 最大 5 MB · 仅在浏览器本地转 Base64",
		removeImg: "移除",
		urlPlaceholder: "https://cdn.verifik.co/sample-id-front.jpg",
		runLive: "运行真实 Document Liveness 检测",
		runningLive: "正在调用 POST /v2/document-liveness...",
		needTokenHint: "请先在上方连接 ai.verifik.co、邮箱 OTP 登录或粘贴 JWT。",
		needImageHint: "请上传证件照片或输入允许的 HTTPS 图片链接。",
		needPipelineHint: "请至少启用一个防伪检测通道。",
		idleTitle: "准备就绪，可运行真实证件防伪检测",
		idleBody: "连接 Verifik 会话并上传证件图片后，点击运行按钮直接调用 POST /v2/document-liveness。",
		reconnect: "重新连接 / 登录",
		addCredits: "前往 Smart-Agent 充值额度",
		expandJson: "展开完整 JSON 响应",
		collapseJson: "收起 JSON 响应",
		copy: "复制",
		copied: "已复制",
		fullRef: "查看完整接口文档 →",
		sizeError: "图片大小超过 5 MB 限制，请先压缩。",
		typeError: "请选择有效的图片文件。",
	},
};

function detectLocale(pathname) {
	if (!pathname) return "en";
	const match = pathname.match(/^\/verifik-(es|fr|pt|ko|ja|zh)(?:\/|$)/);
	if (!match) return "en";
	return match[1] === "zh" ? "zh-CN" : match[1];
}

function docLivenessRefPath(locale) {
	if (locale === "es") return "/verifik-es/resources/crear-una-vivacidad-documento/";
	if (locale === "en") return "/resources/create-a-document-liveness/";
	const slugLang = locale === "zh-CN" ? "zh" : locale;
	return `/verifik-${slugLang}/resources/create-a-document-liveness/`;
}

function renderHighlightedJson(value) {
	const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
	const tokenRegex =
		/("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

	const nodes = [];
	let lastIndex = 0;
	let match;
	let idx = 0;

	while ((match = tokenRegex.exec(text)) !== null) {
		if (match.index > lastIndex) {
			nodes.push(
				<span key={`p-${idx++}`} className={styles.tokPunc}>
					{text.slice(lastIndex, match.index)}
				</span>
			);
		}
		const token = match[0];
		let cls = styles.tokNum;
		if (token.startsWith('"')) {
			cls = match[2] ? styles.tokKey : styles.tokStr;
		} else if (token === "true" || token === "false") {
			cls = styles.tokBool;
		} else if (token === "null") {
			cls = styles.tokNull;
		}
		nodes.push(
			<span key={`t-${idx++}`} className={cls}>
				{token}
			</span>
		);
		lastIndex = tokenRegex.lastIndex;
	}

	if (lastIndex < text.length) {
		nodes.push(
			<span key={`p-${idx++}`} className={styles.tokPunc}>
				{text.slice(lastIndex)}
			</span>
		);
	}
	return nodes;
}

export default function DocumentLivenessSimulator() {
	const { pathname } = useLocation();
	const locale = detectLocale(pathname);
	const copy = COPY[locale] || COPY.en;
	const { token, isConnected, openConnectModal } = useVerifikAuth();

	const [mode, setMode] = useState("simulated"); // "simulated" | "live"
	const [scenarioId, setScenarioId] = useState("screen-replay");
	const [enabled, setEnabled] = useState({
		screenReplay: true,
		printedCopy: true,
		portraitSubstitution: true,
		digitalManipulation: true,
	});
	const [calibrations, setCalibrations] = useState({
		screenReplay: "REGULAR",
		printedCopy: "REGULAR",
		portraitSubstitution: "HARD",
		digitalManipulation: "HARD",
	});
	const [includeForensicReport, setIncludeForensicReport] = useState(true);
	const [outputTab, setOutputTab] = useState("response"); // response | request | curl | node | python
	const [copied, setCopied] = useState(false);

	// Live mode state
	const [imageSourceMode, setImageSourceMode] = useState("upload"); // "upload" | "url"
	const [uploadedFile, setUploadedFile] = useState(null); // { name, size, dataUrl }
	const [imageUrl, setImageUrl] = useState("");
	const [uploadError, setUploadError] = useState("");
	const [isDragging, setIsDragging] = useState(false);
	const [isRunning, setIsRunning] = useState(false);
	const [liveResult, setLiveResult] = useState(null); // { status, latencyMs, body, error }
	const [jsonExpanded, setJsonExpanded] = useState(true);

	const copyTimerRef = useRef(null);
	const fileInputRef = useRef(null);
	const abortRef = useRef(null);

	useEffect(() => {
		return () => {
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
			if (abortRef.current) abortRef.current.abort();
		};
	}, []);

	const scenario = useMemo(
		() => SCENARIOS.find((item) => item.id === scenarioId) || SCENARIOS[0],
		[scenarioId]
	);

	const activeChecks = useMemo(
		() => CHECKS.filter((check) => enabled[check.id]),
		[enabled]
	);

	// Simulated evaluation
	const evaluation = useMemo(() => {
		if (activeChecks.length === 0) {
			return {
				httpStatus: 409,
				isLive: false,
				chargesCount: 0,
				estimatedLatency: "~0.1s",
				failedChecks: [],
				response: {
					code: "Conflict",
					message: "At least one validation must be selected",
				},
			};
		}

		const perCheck = {};
		const failedChecks = [];
		const decisionConfidence = {};
		let minScore = 1;

		for (const check of activeChecks) {
			const prob = scenario.scores[check.id];
			const cal = calibrations[check.id];
			const threshold = CALIBRATION_THRESHOLDS[cal];
			const passed = prob >= threshold;
			perCheck[check.probKey] = prob;
			decisionConfidence[check.id] = Number(
				Math.min(0.99, Math.max(0.74, passed ? prob : 1 - prob)).toFixed(4)
			);
			if (prob < minScore) minScore = prob;
			if (!passed) failedChecks.push(check.id);
		}

		const isLive = failedChecks.length === 0;
		decisionConfidence.overall = Number(
			Math.min(...Object.values(decisionConfidence)).toFixed(4)
		);

		const data = {
			_id: "69001b0d3440483cbaae2d68",
			imageSaved: false,
			validateScreenReplay: enabled.screenReplay,
			validatePrintedCopy: enabled.printedCopy,
			validatePortraitSubstitution: enabled.portraitSubstitution,
			validateDigitalManipulation: enabled.digitalManipulation,
		};

		for (const check of activeChecks) {
			data[check.calKey] = calibrations[check.id];
		}
		Object.assign(data, perCheck);

		data.isLive = isLive;
		data.aggregatedScore = Number(minScore.toFixed(4));
		data.aggregateWarnings = [];
		data.chargesCount = activeChecks.length;
		data.decisionConfidence = decisionConfidence;

		if (includeForensicReport) {
			data.forensicAnalysis = {
				summary:
					isLive && scenario.id !== "genuine"
						? "Enabled pipelines passed the selected calibration thresholds; consider stricter calibration (REGULAR or HARD) if higher assurance is required."
						: scenario.forensic.summary,
				suspiciousRegions: isLive ? [] : scenario.forensic.suspiciousRegions,
				visualIndicators: scenario.forensic.visualIndicators,
				recommendation: isLive ? "APPROVE" : "REJECT",
			};
		}

		return {
			httpStatus: 200,
			isLive,
			chargesCount: activeChecks.length,
			estimatedLatency: includeForensicReport ? "~6.0s" : "~1.1s",
			failedChecks,
			response: {
				id: isLive ? "DL9X2" : "DL9X3",
				data,
				signature: {
					dateTime: "December 8, 2026 5:30 PM",
					message: "Certified by Verifik.co",
				},
			},
		};
	}, [activeChecks, calibrations, enabled, includeForensicReport, scenario]);

	const activeLiveImageValue = useMemo(() => {
		if (imageSourceMode === "url") return imageUrl.trim();
		return uploadedFile?.dataUrl || "";
	}, [imageSourceMode, imageUrl, uploadedFile]);

	const displayRequestPayload = useMemo(() => {
		const previewImage =
			mode === "live"
				? imageSourceMode === "url" && imageUrl.trim()
					? imageUrl.trim()
					: uploadedFile
						? `<base64-data-uri:${uploadedFile.name} (${Math.round(uploadedFile.size / 1024)} KB)>`
						: "<upload-image-or-url>"
				: "<base64-or-allowlisted-https-url>";

		const body = {
			image: previewImage,
			validateScreenReplay: enabled.screenReplay,
			validatePrintedCopy: enabled.printedCopy,
			validatePortraitSubstitution: enabled.portraitSubstitution,
			validateDigitalManipulation: enabled.digitalManipulation,
		};
		for (const check of activeChecks) {
			body[check.calKey] = calibrations[check.id];
		}
		body.includeForensicReport = includeForensicReport;
		body.saveImage = false;
		return body;
	}, [activeChecks, calibrations, enabled, imageSourceMode, imageUrl, includeForensicReport, mode, uploadedFile]);

	const snippets = useMemo(() => {
		const jsonBody = JSON.stringify(displayRequestPayload, null, 2);
		const curl = `curl -X POST "https://api.verifik.co/v2/document-liveness" \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer $VERIFIK_TOKEN" \\\n  -d '${jsonBody}'`;
		const node = `const res = await fetch("https://api.verifik.co/v2/document-liveness", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json",\n    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,\n  },\n  body: JSON.stringify(${jsonBody}),\n  signal: AbortSignal.timeout(30_000),\n});\nconst data = await res.json();\nconsole.log(data);`;
		const pyJson = jsonBody
			.replace(/\btrue\b/g, "True")
			.replace(/\bfalse\b/g, "False")
			.replace(/\bnull\b/g, "None");
		const python = `import os, requests\n\nres = requests.post(\n    "https://api.verifik.co/v2/document-liveness",\n    headers={\n        "Content-Type": "application/json",\n        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",\n    },\n    json=${pyJson},\n    timeout=30,\n)\nprint(res.json())`;
		return { curl, node, python };
	}, [displayRequestPayload]);

	const activeResponseObject = useMemo(() => {
		if (mode === "simulated") return evaluation.response;
		if (liveResult?.body) return liveResult.body;
		return null;
	}, [evaluation.response, liveResult, mode]);

	const activeForensic = useMemo(() => {
		if (mode === "simulated") {
			return includeForensicReport && evaluation.httpStatus === 200
				? evaluation.response.data.forensicAnalysis
				: null;
		}
		return liveResult?.body?.data?.forensicAnalysis || null;
	}, [evaluation, includeForensicReport, liveResult, mode]);

	const liveScoresByCheck = useMemo(() => {
		const d = liveResult?.body?.data;
		if (!d) return null;
		const map = {};
		for (const check of CHECKS) {
			if (typeof d[check.probKey] === "number") {
				map[check.id] = d[check.probKey];
			}
		}
		return Object.keys(map).length > 0 ? map : null;
	}, [liveResult]);

	const activeCopyText = useMemo(() => {
		if (outputTab === "curl") return snippets.curl;
		if (outputTab === "node") return snippets.node;
		if (outputTab === "python") return snippets.python;
		if (outputTab === "request") return JSON.stringify(displayRequestPayload, null, 2);
		return activeResponseObject ? JSON.stringify(activeResponseObject, null, 2) : snippets.curl;
	}, [activeResponseObject, displayRequestPayload, outputTab, snippets]);

	const highlightedResponse = useMemo(
		() => (activeResponseObject ? renderHighlightedJson(activeResponseObject) : null),
		[activeResponseObject]
	);
	const highlightedRequest = useMemo(
		() => renderHighlightedJson(displayRequestPayload),
		[displayRequestPayload]
	);

	const processFile = useCallback(
		(file) => {
			setUploadError("");
			if (!file) return;
			const isImageType =
				file.type.startsWith("image/") || /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name);
			if (!isImageType) {
				setUploadError(copy.typeError);
				return;
			}
			if (file.size > MAX_UPLOAD_BYTES) {
				setUploadError(copy.sizeError);
				return;
			}
			const reader = new FileReader();
			reader.onload = () => {
				setUploadedFile({
					name: file.name,
					size: file.size,
					dataUrl: typeof reader.result === "string" ? reader.result : "",
				});
			};
			reader.onerror = () => {
				setUploadError("Could not read image file.");
			};
			reader.readAsDataURL(file);
		},
		[copy.sizeError, copy.typeError]
	);

	const handleDrop = useCallback(
		(event) => {
			event.preventDefault();
			setIsDragging(false);
			const file = event.dataTransfer?.files?.[0];
			if (file) processFile(file);
		},
		[processFile]
	);

	const handleToggleCheck = useCallback((id) => {
		setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
	}, []);

	const handleSetCalibration = useCallback((id, level) => {
		setCalibrations((prev) => ({ ...prev, [id]: level }));
	}, []);

	const handleCopy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(activeCopyText);
			setCopied(true);
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
			copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
		} catch {
			setCopied(false);
		}
	}, [activeCopyText]);

	const handleRunLive = useCallback(async () => {
		if (!isConnected || !token || !activeLiveImageValue || activeChecks.length === 0) return;
		if (abortRef.current) abortRef.current.abort();
		const controller = new AbortController();
		abortRef.current = controller;

		setIsRunning(true);
		setLiveResult(null);
		setOutputTab("response");

		const body = {
			image: activeLiveImageValue,
			validateScreenReplay: enabled.screenReplay,
			validatePrintedCopy: enabled.printedCopy,
			validatePortraitSubstitution: enabled.portraitSubstitution,
			validateDigitalManipulation: enabled.digitalManipulation,
			includeForensicReport,
			saveImage: false,
		};
		for (const check of activeChecks) {
			body[check.calKey] = calibrations[check.id];
		}

		const started = performance.now();
		try {
			const res = await fetch("https://api.verifik.co/v2/document-liveness", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token.trim()}`,
				},
				body: JSON.stringify(body),
				signal: controller.signal,
			});
			const latencyMs = Math.round(performance.now() - started);
			const rawText = await res.text();
			let parsed;
			try {
				parsed = JSON.parse(rawText);
			} catch {
				parsed = { raw: rawText };
			}
			setLiveResult({
				status: res.status,
				latencyMs,
				body: parsed,
				error: res.ok ? null : parsed?.message || parsed?.code || `HTTP ${res.status}`,
			});
		} catch (err) {
			if (err?.name === "AbortError") return;
			const latencyMs = Math.round(performance.now() - started);
			setLiveResult({
				status: 0,
				latencyMs,
				body: null,
				error:
					err?.message ||
					"Network or CORS error calling https://api.verifik.co/v2/document-liveness. You can copy the cURL snippet to run from your terminal.",
			});
		} finally {
			setIsRunning(false);
		}
	}, [
		activeChecks,
		activeLiveImageValue,
		calibrations,
		enabled,
		includeForensicReport,
		isConnected,
		token,
	]);

	// Verdict telemetry
	const verdictState = useMemo(() => {
		if (mode === "simulated") {
			if (evaluation.httpStatus === 409) {
				return { cls: styles.verdictError, text: "409 Conflict", kind: "error" };
			}
			return evaluation.isLive
				? { cls: styles.verdictLive, text: "LIVE · APPROVE", kind: "live" }
				: { cls: styles.verdictSpoof, text: "SPOOF · REJECT", kind: "spoof" };
		}
		if (!liveResult) {
			return { cls: styles.verdictIdle, text: "READY", kind: "idle" };
		}
		if (liveResult.status === 200 && liveResult.body?.data) {
			const isLive = Boolean(liveResult.body.data.isLive);
			return isLive
				? { cls: styles.verdictLive, text: "200 · LIVE", kind: "live" }
				: { cls: styles.verdictSpoof, text: "200 · SPOOF", kind: "spoof" };
		}
		return {
			cls: styles.verdictError,
			text: liveResult.status ? `HTTP ${liveResult.status}` : "NETWORK ERR",
			kind: "error",
		};
	}, [evaluation, liveResult, mode]);

	const canRunLive = isConnected && Boolean(activeLiveImageValue) && activeChecks.length > 0 && !isRunning;

	return (
		<section
			id="document-liveness-lab"
			className={styles.simulator}
			aria-label="Interactive Document Liveness Calibration Simulator"
		>
			<div className={styles.topBar}>
				<div className={styles.topTitleWrap}>
					<span className={styles.topEyebrow}>
						<Cpu size={13} aria-hidden="true" />
						<span>POST /v2/document-liveness</span>
					</span>
					<h3 className={styles.topTitle}>{copy.title}</h3>
				</div>

				<div className={styles.topRight}>
					<div className={styles.modeSwitch} role="tablist" aria-label="Simulator mode">
						<button
							type="button"
							role="tab"
							aria-selected={mode === "simulated"}
							className={`${styles.modeBtn} ${mode === "simulated" ? styles.modeBtnActive : ""}`}
							onClick={() => setMode("simulated")}
						>
							<Cpu size={13} aria-hidden="true" />
							<span>{copy.simMode}</span>
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={mode === "live"}
							className={`${styles.modeBtn} ${mode === "live" ? styles.modeBtnLiveActive : ""}`}
							onClick={() => setMode("live")}
						>
							<Zap size={13} aria-hidden="true" />
							<span>{copy.liveMode}</span>
						</button>
					</div>

					<div className={styles.telemetryRow}>
						<span className={styles.metricPill}>
							<span>Pipelines:</span>
							<strong>{activeChecks.length}</strong>
						</span>
						<span className={styles.metricPill}>
							<Clock size={12} aria-hidden="true" />
							<strong>
								{mode === "live" && liveResult?.latencyMs
									? `${liveResult.latencyMs}ms`
									: evaluation.estimatedLatency}
							</strong>
						</span>
						<span className={`${styles.verdict} ${verdictState.cls}`} aria-live="polite">
							{verdictState.kind === "error" ? (
								<AlertTriangle size={13} aria-hidden="true" />
							) : verdictState.kind === "live" ? (
								<CheckCircle2 size={13} aria-hidden="true" />
							) : verdictState.kind === "spoof" ? (
								<ShieldAlert size={13} aria-hidden="true" />
							) : (
								<Zap size={13} aria-hidden="true" />
							)}
							<span>{verdictState.text}</span>
						</span>
					</div>
				</div>
			</div>

			{/* Step 1: Scenario Picker (Simulated) OR Auth + Image Upload (Live) */}
			{mode === "simulated" ? (
				<div className={styles.scenarioStrip}>
					<p className={styles.stripLabel}>{copy.step1Sim}</p>
					<div className={styles.scenarioGrid} role="radiogroup" aria-label="Test document scenarios">
						{SCENARIOS.map(({ id, title, subtitle, Icon }) => {
							const active = id === scenario.id;
							return (
								<button
									key={id}
									type="button"
									role="radio"
									aria-checked={active}
									className={`${styles.scenarioCard} ${active ? styles.scenarioCardActive : ""}`}
									onClick={() => setScenarioId(id)}
								>
									<span className={styles.scenarioCardTop}>
										<Icon size={16} aria-hidden="true" />
										<span>{title}</span>
									</span>
									<span className={styles.scenarioCardSub}>{subtitle}</span>
								</button>
							);
						})}
					</div>
				</div>
			) : (
				<div className={styles.liveStrip}>
					<p className={styles.stripLabel}>{copy.step1Live}</p>
					<VerifikAuthBar />

					<div className={styles.imageSourceBar}>
						<div className={styles.sourceToggle} role="tablist" aria-label="Document image source">
							<button
								type="button"
								role="tab"
								aria-selected={imageSourceMode === "upload"}
								className={`${styles.sourceBtn} ${imageSourceMode === "upload" ? styles.sourceBtnActive : ""}`}
								onClick={() => setImageSourceMode("upload")}
							>
								<Upload size={13} aria-hidden="true" />
								<span>{copy.uploadTab}</span>
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={imageSourceMode === "url"}
								className={`${styles.sourceBtn} ${imageSourceMode === "url" ? styles.sourceBtnActive : ""}`}
								onClick={() => setImageSourceMode("url")}
							>
								<Link2 size={13} aria-hidden="true" />
								<span>{copy.urlTab}</span>
							</button>
						</div>
					</div>

					{imageSourceMode === "upload" ? (
						<div
							className={`${styles.dropzone} ${isDragging ? styles.dropzoneDragging : ""}`}
							onDragOver={(e) => {
								e.preventDefault();
								setIsDragging(true);
							}}
							onDragLeave={() => setIsDragging(false)}
							onDrop={handleDrop}
							onClick={() => fileInputRef.current?.click()}
							role="button"
							tabIndex={0}
							onKeyDown={(e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									fileInputRef.current?.click();
								}
							}}
						>
							<input
								ref={fileInputRef}
								type="file"
								accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
								className={styles.hiddenInput}
								onChange={(e) => processFile(e.target.files?.[0])}
							/>
							<div className={styles.dropzoneLeft}>
								{uploadedFile?.dataUrl ? (
									<img
										src={uploadedFile.dataUrl}
										alt="Uploaded document preview"
										className={styles.thumb}
									/>
								) : (
									<span className={styles.dropzoneIcon} aria-hidden="true">
										<ImageIcon size={20} />
									</span>
								)}
								<div>
									<span className={styles.dropzoneTitle}>
										{uploadedFile ? uploadedFile.name : copy.dropPrompt}
									</span>
									<span className={styles.dropzoneSub}>
										{uploadedFile
											? `${Math.round(uploadedFile.size / 1024)} KB · Base64 ready`
											: copy.dropSub}
									</span>
								</div>
							</div>
							{uploadedFile ? (
								<button
									type="button"
									className={styles.removeImgBtn}
									onClick={(e) => {
										e.stopPropagation();
										setUploadedFile(null);
										if (fileInputRef.current) fileInputRef.current.value = "";
									}}
								>
									<Trash2 size={13} aria-hidden="true" />
									<span>{copy.removeImg}</span>
								</button>
							) : null}
						</div>
					) : (
						<input
							type="url"
							className={styles.urlInput}
							value={imageUrl}
							onChange={(e) => setImageUrl(e.target.value)}
							placeholder={copy.urlPlaceholder}
							aria-label={copy.urlTab}
						/>
					)}
					{uploadError ? (
						<p className={styles.uploadError} role="alert">
							{uploadError}
						</p>
					) : null}
				</div>
			)}

			{/* 2-Column Workspace */}
			<div className={styles.body}>
				<div className={styles.controlsCol}>
					<p className={styles.stripLabel}>{copy.step2}</p>

					{CHECKS.map((check) => {
						const isOn = enabled[check.id];
						const cal = calibrations[check.id];
						const threshold = CALIBRATION_THRESHOLDS[cal];
						const score =
							mode === "simulated"
								? scenario.scores[check.id]
								: liveScoresByCheck?.[check.id];
						const hasScore = typeof score === "number";
						const passed = hasScore ? score >= threshold : null;

						return (
							<div
								key={check.id}
								className={`${styles.checkCard} ${!isOn ? styles.checkCardDisabled : ""}`}
							>
								<div className={styles.checkHeader}>
									<label className={styles.toggleLabel}>
										<input
											type="checkbox"
											className={styles.checkbox}
											checked={isOn}
											onChange={() => handleToggleCheck(check.id)}
										/>
										<span>
											<span className={styles.checkName}>{check.label}</span>
											<span className={styles.checkKey}>{check.flagKey}</span>
										</span>
									</label>

									<span
										className={`${styles.checkStatus} ${
											!isOn
												? styles.checkOff
												: !hasScore
													? styles.checkOff
													: passed
														? styles.checkPass
														: styles.checkFail
										}`}
									>
										{!isOn
											? "OFF"
											: !hasScore
												? "ARMED"
												: passed
													? "PASS"
													: "SPOOF"}
									</span>
								</div>

								{isOn ? (
									<div className={styles.checkControls}>
										<div className={styles.calGroup} role="group" aria-label={`${check.label} calibration`}>
											{CALIBRATIONS.map((level) => (
												<button
													key={level}
													type="button"
													aria-pressed={cal === level}
													className={`${styles.calBtn} ${cal === level ? styles.calBtnActive : ""}`}
													onClick={() => handleSetCalibration(check.id, level)}
												>
													{level} ({CALIBRATION_THRESHOLDS[level].toFixed(2)})
												</button>
											))}
										</div>

										{hasScore ? (
											<div className={styles.meterRow}>
												<div className={styles.meterTrack} aria-hidden="true">
													<div
														className={`${styles.meterFill} ${passed ? styles.meterFillPass : styles.meterFillFail}`}
														style={{ width: `${Math.round(score * 100)}%` }}
													/>
													<span
														className={styles.meterThreshold}
														style={{ left: `${Math.round(threshold * 100)}%` }}
														title={`Threshold: ${threshold.toFixed(2)}`}
													/>
												</div>
												<span className={styles.meterValue}>
													{score.toFixed(3)} / {threshold.toFixed(2)}
												</span>
											</div>
										) : null}
									</div>
								) : null}
							</div>
						);
					})}

					{/* Forensic Report Toggle */}
					<div className={styles.forensicCard}>
						<div className={styles.forensicInfo}>
							<div className={styles.forensicTitleRow}>
								<Sparkles size={14} aria-hidden="true" />
								<span className={styles.forensicTitle}>includeForensicReport</span>
								<span className={styles.freeBadge}>AI Forensics</span>
							</div>
							<p className={styles.forensicSub}>
								Attaches structured AI <code>forensicAnalysis</code> (summary, suspicious regions, recommendation). Typical latency: <strong>~1.1s</strong> off vs <strong>~6.0s</strong> on.
							</p>
						</div>

						<button
							type="button"
							role="switch"
							aria-checked={includeForensicReport}
							aria-label="Toggle includeForensicReport"
							className={`${styles.switchBtn} ${includeForensicReport ? styles.switchBtnOn : ""}`}
							onClick={() => setIncludeForensicReport((prev) => !prev)}
						>
							<span className={styles.switchKnob} />
						</button>
					</div>

					{mode === "live" ? (
						<>
							<button
								type="button"
								className={styles.runBtn}
								disabled={!canRunLive}
								onClick={handleRunLive}
							>
								{isRunning ? (
									<Loader2 size={16} className={styles.spin} aria-hidden="true" />
								) : (
									<Play size={16} aria-hidden="true" />
								)}
								<span>{isRunning ? copy.runningLive : copy.runLive}</span>
							</button>
							{!canRunLive && !isRunning ? (
								<p className={styles.runHint}>
									{!isConnected
										? copy.needTokenHint
										: !activeLiveImageValue
											? copy.needImageHint
											: copy.needPipelineHint}
								</p>
							) : null}
						</>
					) : null}
				</div>

				{/* Right Output Column */}
				<div className={styles.outputCol}>
					<div className={styles.outputBar}>
						<div className={styles.outputTabs} role="tablist" aria-label="Simulator payload view">
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "response"}
								className={`${styles.outputTab} ${outputTab === "response" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("response")}
							>
								Response (
								{mode === "simulated"
									? evaluation.httpStatus
									: liveResult?.status || "—"}
								)
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "request"}
								className={`${styles.outputTab} ${outputTab === "request" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("request")}
							>
								Request
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "curl"}
								className={`${styles.outputTab} ${outputTab === "curl" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("curl")}
							>
								cURL
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "node"}
								className={`${styles.outputTab} ${outputTab === "node" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("node")}
							>
								Node.js
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "python"}
								className={`${styles.outputTab} ${outputTab === "python" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("python")}
							>
								Python
							</button>
						</div>

						<button
							type="button"
							className={`${styles.copyBtn} ${copied ? styles.copyBtnCopied : ""}`}
							onClick={handleCopy}
						>
							{copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
							<span>{copied ? copy.copied : copy.copy}</span>
						</button>
					</div>

					{/* Live Error Banner */}
					{mode === "live" && liveResult?.error && outputTab === "response" ? (
						<div className={styles.liveErrorBanner} role="alert">
							<div>
								<strong>
									{liveResult.status ? `HTTP ${liveResult.status}` : "Request Error"}:
								</strong>{" "}
								{liveResult.error}
							</div>
							<div className={styles.liveErrorActions}>
								{liveResult.status === 401 ? (
									<button
										type="button"
										className={styles.errorActionBtn}
										onClick={() => openConnectModal("smart-agent")}
									>
										<span>{copy.reconnect}</span>
									</button>
								) : null}
								{liveResult.status === 403 || liveResult.status === 409 ? (
									<a
										className={styles.errorActionBtn}
										href="https://ai.verifik.co/add-credits"
										target="_blank"
										rel="noreferrer"
									>
										<span>{copy.addCredits}</span>
										<ExternalLink size={12} aria-hidden="true" />
									</a>
								) : null}
							</div>
						</div>
					) : null}

					{/* AI Forensic Preview */}
					{activeForensic && outputTab === "response" ? (
						<div className={styles.forensicPreview}>
							<div className={styles.forensicPreviewHead}>
								<span>AI Forensic Analysis</span>
								<span>Recommendation: {activeForensic.recommendation || "—"}</span>
							</div>
							<p className={styles.forensicPreviewText}>{activeForensic.summary}</p>
							{Array.isArray(activeForensic.suspiciousRegions) &&
							activeForensic.suspiciousRegions.length > 0 ? (
								<div className={styles.regionChips}>
									{activeForensic.suspiciousRegions.map((item, i) => (
										<span key={`${item.region || i}`} className={styles.regionChip}>
											{item.region}: {item.finding} ({item.severity})
										</span>
									))}
								</div>
							) : null}
						</div>
					) : null}

					{/* Collapsible JSON toggle in Live mode */}
					{mode === "live" && outputTab === "response" && highlightedResponse ? (
						<div className={styles.jsonToggleRow}>
							<button
								type="button"
								className={styles.jsonToggleBtn}
								onClick={() => setJsonExpanded((prev) => !prev)}
								aria-expanded={jsonExpanded}
							>
								{jsonExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
								<span>{jsonExpanded ? copy.collapseJson : copy.expandJson}</span>
							</button>
						</div>
					) : null}

					{mode === "live" && outputTab === "response" && !highlightedResponse ? (
						<div className={styles.liveIdleState}>
							<strong>{copy.idleTitle}</strong>
							<span>{copy.idleBody}</span>
						</div>
					) : outputTab !== "response" || jsonExpanded || mode === "simulated" ? (
						<pre className={styles.codeOut}>
							<code>
								{outputTab === "curl"
									? snippets.curl
									: outputTab === "node"
										? snippets.node
										: outputTab === "python"
											? snippets.python
											: outputTab === "request"
												? highlightedRequest
												: highlightedResponse}
							</code>
						</pre>
					) : null}

					<div className={styles.outputFooter}>
						<span>Zero charge on 4xx/503 errors · Max 8 MB API / 5 MB browser upload</span>
						<Link to={docLivenessRefPath(locale)}>{copy.fullRef}</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
