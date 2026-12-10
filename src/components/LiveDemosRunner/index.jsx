import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import {
	ArrowDownRight,
	Camera,
	Check,
	Copy,
	ExternalLink,
	FileCheck2,
	IdCard,
	Image as ImageIcon,
	Loader2,
	Play,
	ScanFace,
	ScanLine,
	ShieldAlert,
	Sparkles,
	Trash2,
	Upload,
	X,
	Zap,
} from "lucide-react";
import { useVerifikAuth } from "@site/src/context/VerifikAuthContext";
import { VerifikAuthBar } from "@site/src/components/VerifikConnectModal";
import styles from "./styles.module.css";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const COPY = {
	en: {
		eyebrow: "Interactive Live API Studio",
		title: "Run Real API Demos",
		subtitle:
			"Connect your Verifik session once to execute real requests across Document Liveness, Colombia eKYC, OCR Scan Agent, Face Liveness, and OFAC screening—or test Colombia ID free without a token.",
		sandboxTip: "Sandbox tip: use test ID 10000001 (free when Sandbox Mode is on in ai.verifik.co).",
		tabs: {
			docLiveness: "Document Liveness",
			colombiaId: "Colombia ID / eKYC",
			ocrScanAgent: "OCR Scan Agent",
			faceLiveness: "Face Liveness",
			ofac: "Global Sanctions / OFAC",
		},
		descriptions: {
			docLiveness: "Upload a photo of a physical ID card to detect screen replays, photocopies, portrait swaps, and digital edits in real time.",
			colombiaId: "Verify a Colombian Cédula de Ciudadanía (CC) or PPT directly against Registraduría records—or test the free masked public preview with no token.",
			ocrScanAgent: "Upload an identity or legal document photo to extract structured JSON fields with Verifik SmartScan AI.",
			faceLiveness: "Upload a selfie or capture one from your browser camera to run single-frame iBeta Level 2 passive face liveness detection.",
			ofac: "Screen any individual or entity name in real time against the U.S. Treasury OFAC Specially Designated Nationals (SDN) list.",
		},
		responseTab: "Response",
		coHint: "5–10 digits, no dots or spaces (Sandbox: 10000001)",
		tryPrefix: "Try",
		freeBadge: "Free Preview",
		required: "Required",
		optional: "Optional",
		run: "Run Live Request",
		running: "Sending request to api.verifik.co...",
		needAuth: "Connect ai.verifik.co, sign in with Email OTP, or paste a JWT above to run this live demo.",
		creditNotice: "In-memory JWT only · Live requests to api.verifik.co may consume credits unless Sandbox Mode is enabled.",
		freeNotice: "Free public masked preview · Zero token & zero credits required.",
		freePreviewLabel: "Try Free Masked Preview (No Token)",
		freePreviewSub: "Calls GET /v2/co/public/cedula with masked name fields so you can inspect a real live response right away.",
		uploadPrompt: "Click or drop an image (max 5 MB)",
		uploadSub: "JPEG, PNG, WebP, or HEIC · encoded to Base64 locally",
		openCamera: "Capture from Camera",
		takeSnapshot: "Take Snapshot",
		closeCamera: "Cancel Camera",
		cameraError: "Camera access unavailable or denied. You can upload a selfie image instead.",
		idleTitle: "Ready to execute a real Verifik API call",
		idleBody: "Fill in the parameters on the left and click Run Live Request, or switch to cURL / Node.js / Python to copy the exact code.",
		reconnect: "Reconnect / Sign in",
		addCredits: "Add credits in Smart-Agent",
		copy: "Copy",
		copied: "Copied",
		openDocs: "Open endpoint docs →",
		jumpLab: "Need per-pipeline SOFT/REGULAR/HARD calibration? Jump to the full lab below",
	},
	es: {
		eyebrow: "Estudio Interactivo de API en Vivo",
		title: "Ejecuta Demos Reales de la API",
		subtitle:
			"Conecta tu sesión de Verifik una sola vez para ejecutar llamadas reales en Vivacidad de Documentos, Cédula Colombia, OCR Scan Agent, Vitalidad Facial y OFAC—o prueba Cédula Colombia gratis sin token.",
		sandboxTip: "Tip Sandbox: usa el documento 10000001 (gratis con Modo Sandbox activo en ai.verifik.co).",
		tabs: {
			docLiveness: "Vivacidad de Documentos",
			colombiaId: "Cédula Colombia / eKYC",
			ocrScanAgent: "OCR Scan Agent",
			faceLiveness: "Vitalidad Facial",
			ofac: "Sanciones / OFAC",
		},
		descriptions: {
			docLiveness: "Sube la foto de un documento físico para detectar fotos de pantalla, fotocopias, retratos sustituidos y edición digital en tiempo real.",
			colombiaId: "Verifica una Cédula de Ciudadanía (CC) o PPT colombiana contra la Registraduría—o prueba gratis la consulta pública enmascarada sin token.",
			ocrScanAgent: "Sube la imagen de un documento de identidad o legal para extraer campos JSON estructurados con Verifik SmartScan IA.",
			faceLiveness: "Sube una selfie o captúrala con la cámara de tu navegador para ejecutar detección de vitalidad facial pasiva iBeta Nivel 2.",
			ofac: "Consulta cualquier persona o entidad en tiempo real contra la lista de sanciones OFAC SDN del Tesoro de EE. UU.",
		},
		responseTab: "Respuesta",
		coHint: "5–10 dígitos sin puntos ni espacios (Sandbox: 10000001)",
		tryPrefix: "Probar",
		freeBadge: "Gratis",
		required: "Requerido",
		optional: "Opcional",
		run: "Ejecutar Solicitud Real",
		running: "Enviando solicitud a api.verifik.co...",
		needAuth: "Conecta ai.verifik.co, inicia sesión con Email OTP o pega un JWT arriba para ejecutar esta demo real.",
		creditNotice: "JWT solo en memoria · Las llamadas reales a api.verifik.co pueden consumir créditos salvo en Modo Sandbox.",
		freeNotice: "Vista previa pública enmascarada · Sin token y 0 créditos.",
		freePreviewLabel: "Probar Vista Previa Gratis (Sin Token)",
		freePreviewSub: "Llama a GET /v2/co/public/cedula con nombres enmascarados para ver una respuesta real al instante.",
		uploadPrompt: "Haz clic o arrastra una imagen (máx. 5 MB)",
		uploadSub: "JPEG, PNG, WebP o HEIC · codificada a Base64 localmente",
		openCamera: "Capturar con Cámara",
		takeSnapshot: "Tomar Foto",
		closeCamera: "Cancelar Cámara",
		cameraError: "No se pudo acceder a la cámara. Puedes subir una selfie desde tu dispositivo.",
		idleTitle: "Listo para ejecutar una llamada real a Verifik",
		idleBody: "Completa los parámetros a la izquierda y haz clic en Ejecutar Solicitud Real, o copia el código en cURL / Node.js / Python.",
		reconnect: "Reconectar / Iniciar sesión",
		addCredits: "Agregar créditos en Smart-Agent",
		copy: "Copiar",
		copied: "Copiado",
		openDocs: "Abrir documentación del endpoint →",
		jumpLab: "¿Necesitas calibrar SOFT/REGULAR/HARD por pipeline? Ir al laboratorio completo abajo",
	},
	fr: {
		eyebrow: "Studio API interactif en direct",
		title: "Exécuter de vraies démos API",
		subtitle:
			"Connectez votre session Verifik une fois pour lancer de vrais appels Document Liveness, Cédula Colombie, OCR Scan Agent, Face Liveness et OFAC — ou testez l'aperçu gratuit sans jeton.",
		sandboxTip: "Astuce Sandbox : utilisez l'ID de test 10000001 (gratuit si le mode Sandbox est actif dans ai.verifik.co).",
		tabs: {
			docLiveness: "Document Liveness",
			colombiaId: "ID Colombie / eKYC",
			ocrScanAgent: "OCR Scan Agent",
			faceLiveness: "Face Liveness",
			ofac: "Sanctions / OFAC",
		},
		descriptions: {
			docLiveness: "Importez la photo d'une pièce d'identité physique pour détecter relectures d'écran, photocopies, substitutions de portrait et retouches numériques.",
			colombiaId: "Vérifiez une Cédula de Ciudadanía (CC) ou un PPT colombien auprès de la Registraduría — ou essayez l'aperçu masqué gratuit sans jeton.",
			ocrScanAgent: "Importez une image de pièce d'identité ou de document légal pour extraire des champs JSON structurés avec Verifik SmartScan IA.",
			faceLiveness: "Importez un selfie ou capturez-le via votre caméra pour exécuter un contrôle de vivacité faciale passif iBeta Niveau 2.",
			ofac: "Filtrez un individu ou une entité en temps réel sur la liste de sanctions OFAC SDN du Trésor américain.",
		},
		responseTab: "Réponse",
		coHint: "5–10 chiffres, sans points ni espaces (Sandbox : 10000001)",
		tryPrefix: "Essayer",
		freeBadge: "Gratuit",
		required: "Requis",
		optional: "Optionnel",
		run: "Exécuter la requête réelle",
		running: "Envoi vers api.verifik.co...",
		needAuth: "Connectez ai.verifik.co, connectez-vous par OTP e-mail ou collez un JWT ci-dessus.",
		creditNotice: "JWT en mémoire uniquement · Les appels réels peuvent consommer des crédits hors mode Sandbox.",
		freeNotice: "Aperçu public masqué gratuit · Aucun jeton ni crédit requis.",
		freePreviewLabel: "Essayer l'aperçu masqué gratuit (Sans jeton)",
		freePreviewSub: "Appelle GET /v2/co/public/cedula avec des champs masqués pour inspecter une vraie réponse.",
		uploadPrompt: "Cliquez ou déposez une image (5 Mo max)",
		uploadSub: "JPEG, PNG, WebP ou HEIC · encodée localement en Base64",
		openCamera: "Capturer via caméra",
		takeSnapshot: "Prendre une photo",
		closeCamera: "Fermer la caméra",
		cameraError: "Accès caméra indisponible ou refusé. Importez un selfie à la place.",
		idleTitle: "Prêt pour un appel API Verifik réel",
		idleBody: "Renseignez les champs à gauche puis cliquez sur Exécuter la requête réelle.",
		reconnect: "Reconnecter / Se connecter",
		addCredits: "Ajouter des crédits dans Smart-Agent",
		copy: "Copier",
		copied: "Copié",
		openDocs: "Ouvrir la doc de l'endpoint →",
		jumpLab: "Besoin de calibrer SOFT/REGULAR/HARD ? Voir le labo complet ci-dessous",
	},
	pt: {
		eyebrow: "Estúdio Interativo de API ao Vivo",
		title: "Executar Demos Reais da API",
		subtitle:
			"Conecte sua sessão Verifik uma vez para fazer chamadas reais de Document Liveness, ID Colômbia, OCR Scan Agent, Face Liveness e OFAC — ou teste a prévia gratuita sem token.",
		sandboxTip: "Dica Sandbox: use o ID de teste 10000001 (grátis com Modo Sandbox ativo em ai.verifik.co).",
		tabs: {
			docLiveness: "Document Liveness",
			colombiaId: "ID Colômbia / eKYC",
			ocrScanAgent: "OCR Scan Agent",
			faceLiveness: "Face Liveness",
			ofac: "Sanções / OFAC",
		},
		descriptions: {
			docLiveness: "Envie a foto de um documento físico para detectar fotos de tela, fotocópias, retratos substituídos e edições digitais em tempo real.",
			colombiaId: "Verifique uma Cédula de Ciudadanía (CC) ou PPT colombiana na Registraduría — ou teste grátis a prévia pública mascarada sem token.",
			ocrScanAgent: "Envie a imagem de um documento de identidade ou jurídico para extrair campos JSON estruturados com o Verifik SmartScan IA.",
			faceLiveness: "Envie uma selfie ou capture pela câmera do navegador para rodar detecção passiva de prova de vida facial iBeta Nível 2.",
			ofac: "Consulte qualquer pessoa ou entidade em tempo real na lista de sanções OFAC SDN do Tesouro dos EUA.",
		},
		responseTab: "Resposta",
		coHint: "5–10 dígitos sem pontos ou espaços (Sandbox: 10000001)",
		tryPrefix: "Testar",
		freeBadge: "Grátis",
		required: "Obrigatório",
		optional: "Opcional",
		run: "Executar Chamada Real",
		running: "Enviando para api.verifik.co...",
		needAuth: "Conecte ai.verifik.co, entre via Email OTP ou cole um JWT acima.",
		creditNotice: "JWT apenas em memória · Chamadas reais podem consumir créditos fora do Modo Sandbox.",
		freeNotice: "Prévia pública mascarada grátis · Sem token e 0 créditos.",
		freePreviewLabel: "Testar Prévia Mascarada Grátis (Sem Token)",
		freePreviewSub: "Chama GET /v2/co/public/cedula com nomes mascarados para ver uma resposta real agora.",
		uploadPrompt: "Clique ou arraste uma imagem (máx. 5 MB)",
		uploadSub: "JPEG, PNG, WebP ou HEIC · convertida para Base64 localmente",
		openCamera: "Capturar pela Câmera",
		takeSnapshot: "Capturar Foto",
		closeCamera: "Fechar Câmera",
		cameraError: "Câmera indisponível ou negada. Envie uma selfie pelo seletor de arquivos.",
		idleTitle: "Pronto para executar uma chamada real à Verifik",
		idleBody: "Preencha os parâmetros à esquerda e clique em Executar Chamada Real.",
		reconnect: "Reconectar / Entrar",
		addCredits: "Adicionar créditos no Smart-Agent",
		copy: "Copiar",
		copied: "Copiado",
		openDocs: "Abrir documentação do endpoint →",
		jumpLab: "Precisa calibrar SOFT/REGULAR/HARD por pipeline? Ir para o laboratório completo abaixo",
	},
	ko: {
		eyebrow: "인터랙티브 라이브 API 스튜디오",
		title: "실제 API 데모 실행",
		subtitle:
			"Verifik 세션을 한 번 연결하여 문서 진위 검증, 콜롬비아 ID, OCR Scan Agent, 얼굴 라이브니스, OFAC 조회를 실제로 실행하세요. 콜롬비아 ID는 토큰 없이 무료 마스킹 미리보기도 가능합니다.",
		sandboxTip: "샌드박스 팁: ai.verifik.co에서 샌드박스 모드가 켜져 있으면 테스트 ID 10000001을 무료로 사용할 수 있습니다.",
		tabs: {
			docLiveness: "문서 진위 검증",
			colombiaId: "콜롬비아 ID / eKYC",
			ocrScanAgent: "OCR Scan Agent",
			faceLiveness: "얼굴 라이브니스",
			ofac: "글로벌 제재 / OFAC",
		},
		descriptions: {
			docLiveness: "실물 신분증 사진을 업로드하여 화면 재촬영, 복사본, 사진 교체 및 디지털 조작을 실시간으로 탐지합니다.",
			colombiaId: "콜롬비아 주민등록증(CC) 또는 PPT를 Registraduría 공식 기록과 검증하거나 토큰 없이 무료 마스킹 미리보기를 테스트하세요.",
			ocrScanAgent: "신분증 또는 공식 문서 이미지를 업로드해 Verifik SmartScan AI로 구조화된 JSON 필드를 추출합니다.",
			faceLiveness: "셀피를 업로드하거나 브라우저 카메라로 촬영해 단일 프레임 iBeta Level 2 패시브 얼굴 라이브니스를 실행합니다.",
			ofac: "미국 재무부 OFAC SDN 제재 목록에서 개인 또는 법인명을 실시간으로 조회합니다.",
		},
		responseTab: "응답",
		coHint: "점·공백 없는 5–10자리 숫자 (샌드박스: 10000001)",
		tryPrefix: "예시",
		freeBadge: "무료 미리보기",
		required: "필수",
		optional: "선택",
		run: "실시간 요청 실행",
		running: "api.verifik.co로 요청 전송 중...",
		needAuth: "실제 데모를 실행하려면 위에서 ai.verifik.co 연결, 이메일 OTP 로그인 또는 JWT 입력이 필요합니다.",
		creditNotice: "JWT는 메모리에만 유지됩니다 · 샌드박스 모드가 아니면 크레딧이 차감될 수 있습니다.",
		freeNotice: "무료 공개 마스킹 미리보기 · 토큰 및 크레딧 불필요.",
		freePreviewLabel: "무료 마스킹 미리보기 실행 (토큰 불필요)",
		freePreviewSub: "GET /v2/co/public/cedula를 호출하여 마스킹된 실제 응답을 즉시 확인합니다.",
		uploadPrompt: "이미지 클릭 또는 드래그 (최대 5 MB)",
		uploadSub: "JPEG, PNG, WebP, HEIC · 브라우저에서 로컬 Base64 변환",
		openCamera: "카메라로 촬영",
		takeSnapshot: "스냅샷 찍기",
		closeCamera: "카메라 닫기",
		cameraError: "카메라에 접근할 수 없습니다. 대신 셀피 이미지를 업로드하세요.",
		idleTitle: "실제 Verifik API 호출 준비 완료",
		idleBody: "왼쪽 파라미터를 입력하고 실시간 요청 실행을 클릭하세요.",
		reconnect: "다시 연결 / 로그인",
		addCredits: "Smart-Agent에서 크레딧 충전",
		copy: "복사",
		copied: "복사됨",
		openDocs: "엔드포인트 문서 열기 →",
		jumpLab: "파이프라인별 SOFT/REGULAR/HARD 캘리브레이션이 필요하신가요? 아래 전체 랩으로 이동",
	},
	ja: {
		eyebrow: "インタラクティブ ライブ API スタジオ",
		title: "実際の API デモを実行",
		subtitle:
			"Verifik セッションを一度接続すると、書類真贋判定・コロンビア ID・OCR Scan Agent・顔ライブネス・OFAC チェックを実際に実行できます。コロンビア ID はトークン不要の無料プレビューにも対応。",
		sandboxTip: "サンドボックスのヒント: ai.verifik.co でサンドボックスが有効な場合、テスト ID 10000001 は無料です。",
		tabs: {
			docLiveness: "書類真贋判定",
			colombiaId: "コロンビア ID / eKYC",
			ocrScanAgent: "OCR Scan Agent",
			faceLiveness: "顔ライブネス",
			ofac: "国際制裁 / OFAC",
		},
		descriptions: {
			docLiveness: "物理的な身分証画像をアップロードし、画面撮影・コピー・顔写真差し替え・デジタル改ざんをリアルタイムに検知します。",
			colombiaId: "コロンビアの Cédula (CC) または PPT を公式機関と照合します。トークン不要の無料マスクプレビューも利用できます。",
			ocrScanAgent: "身分証や法定書類の画像をアップロードし、Verifik SmartScan AI で構造化 JSON データを抽出します。",
			faceLiveness: "セルフィーをアップロードまたはカメラ撮影し、単一フレーム iBeta Level 2 パッシブ顔ライブネスを実行します。",
			ofac: "米国財務省 OFAC SDN 制裁リストに対して個人・法人名をリアルタイム照会します。",
		},
		responseTab: "レスポンス",
		coHint: "記号・空白なしの 5〜10 桁（サンドボックス: 10000001）",
		tryPrefix: "試す",
		freeBadge: "無料プレビュー",
		required: "必須",
		optional: "任意",
		run: "ライブ API を実行",
		running: "api.verifik.co へ送信中...",
		needAuth: "ライブ実行するには上で ai.verifik.co 接続、メール OTP ログイン、または JWT を入力してください。",
		creditNotice: "JWT はメモリ内のみに保持 · サンドボックス外ではクレジットが消費される場合があります。",
		freeNotice: "無料公開マスクプレビュー · トークン・クレジット不要。",
		freePreviewLabel: "無料マスクプレビューを試す (トークン不要)",
		freePreviewSub: "GET /v2/co/public/cedula を呼び出し、マスク済みの実レスポンスを即座に確認できます。",
		uploadPrompt: "画像をクリックまたはドロップ (最大 5 MB)",
		uploadSub: "JPEG・PNG・WebP・HEIC · ブラウザ内で Base64 変換",
		openCamera: "カメラで撮影",
		takeSnapshot: "スナップショットを撮る",
		closeCamera: "カメラを閉じる",
		cameraError: "カメラにアクセスできません。代わりにセルフィー画像をアップロードしてください。",
		idleTitle: "Verifik ライブ API 実行の準備完了",
		idleBody: "左側のパラメーターを入力し「ライブ API を実行」をクリックしてください。",
		reconnect: "再接続 / サインイン",
		addCredits: "Smart-Agent でクレジット追加",
		copy: "コピー",
		copied: "コピー済み",
		openDocs: "エンドポイントドキュメントを開く →",
		jumpLab: "パイプライン別 SOFT/REGULAR/HARD 閾値調整は下のラボへ",
	},
	"zh-CN": {
		eyebrow: "交互式实时 API 工作室",
		title: "运行真实 API 演示",
		subtitle:
			"连接一次 Verifik 会话即可实时运行证件防伪检测、哥伦比亚身份核验、OCR Scan Agent、人脸活体检测和 OFAC 制裁筛查——也可免令牌免费体验哥伦比亚证件脱敏预览。",
		sandboxTip: "沙盒提示：在 ai.verifik.co 开启沙盒模式时，使用测试证件号 10000001 可免费调用。",
		tabs: {
			docLiveness: "证件防伪检测",
			colombiaId: "哥伦比亚 ID / eKYC",
			ocrScanAgent: "OCR Scan Agent",
			faceLiveness: "人脸活体检测",
			ofac: "全球制裁 / OFAC",
		},
		descriptions: {
			docLiveness: "上传实体证件照片，实时检测屏幕翻拍、彩色复印件、头像替换与数字篡改。",
			colombiaId: "直连哥伦比亚户籍局核验身份证（CC）或 PPT，或免令牌体验免费公开脱敏预览。",
			ocrScanAgent: "上传身份证或法律证件照片，使用 Verifik SmartScan AI 提取结构化 JSON 字段。",
			faceLiveness: "上传自拍或使用浏览器摄像头拍照，运行单帧 iBeta Level 2 静默人脸活体检测。",
			ofac: "实时查询个人或实体名称是否命中美国财政部 OFAC SDN 制裁名单。",
		},
		responseTab: "响应",
		coHint: "5–10 位数字，不含点号或空格（沙盒测试：10000001）",
		tryPrefix: "示例",
		freeBadge: "免费体验",
		required: "必填",
		optional: "可选",
		run: "运行实时请求",
		running: "正在请求 api.verifik.co...",
		needAuth: "请先在上方连接 ai.verifik.co、邮箱 OTP 登录或粘贴 JWT。",
		creditNotice: "JWT 仅存于内存 · 非沙盒模式下调用 api.verifik.co 可能会消耗额度。",
		freeNotice: "免费公开脱敏预览 · 无需令牌，0 额度消耗。",
		freePreviewLabel: "免费体验脱敏预览（无需令牌）",
		freePreviewSub: "调用 GET /v2/co/public/cedula 返回脱敏姓名字段，立即查看真实接口响应。",
		uploadPrompt: "点击或拖放图片（最大 5 MB）",
		uploadSub: "支持 JPEG、PNG、WebP、HEIC · 浏览器本地转 Base64",
		openCamera: "打开摄像头拍照",
		takeSnapshot: "拍摄照片",
		closeCamera: "关闭摄像头",
		cameraError: "无法访问摄像头，请改用上传自拍图片。",
		idleTitle: "已准备好运行真实 Verifik API 请求",
		idleBody: "填写左侧参数后点击「运行实时请求」，或切换至 cURL / Node.js / Python 复制代码。",
		reconnect: "重新连接 / 登录",
		addCredits: "前往 Smart-Agent 充值",
		copy: "复制",
		copied: "已复制",
		openDocs: "查看接口文档 →",
		jumpLab: "需要逐通道调整 SOFT/REGULAR/HARD 阈值？跳转至下方完整实验室",
	},
};

function detectLocale(pathname) {
	if (!pathname) return "en";
	const match = pathname.match(/^\/verifik-(es|fr|pt|ko|ja|zh)(?:\/|$)/);
	if (!match) return "en";
	return match[1] === "zh" ? "zh-CN" : match[1];
}

function docLinkFor(locale, kind) {
	const prefix = locale === "en" ? "" : `/verifik-${locale === "zh-CN" ? "zh" : locale}`;
	if (kind === "docLiveness") {
		return locale === "es"
			? "/verifik-es/resources/crear-una-vivacidad-documento/"
			: `${prefix}/resources/create-a-document-liveness/`;
	}
	if (kind === "colombiaId") {
		return locale === "es" ? "/verifik-es/identidad/colombia/" : `${prefix}/identity/colombia/`;
	}
	if (kind === "ocrScanAgent") {
		return `${prefix}/ocr-engines/scan-agent/`;
	}
	if (kind === "faceLiveness") {
		return locale === "es" ? "/verifik-es/deteccion-vitalidad/" : `${prefix}/biometrics/liveness/`;
	}
	return `${prefix}/background-check/international/ofac-background-check/`;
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

export default function LiveDemosRunner() {
	const { pathname } = useLocation();
	const locale = detectLocale(pathname);
	const copy = COPY[locale] || COPY.en;
	const { token, isConnected, openConnectModal } = useVerifikAuth();

	const [activeTab, setActiveTab] = useState("colombiaId"); // default to Colombia ID so Free Masked Preview works immediately!
	const [outTab, setOutTab] = useState("response"); // response | curl | node | python
	const [copied, setCopied] = useState(false);

	// Form state per demo
	const [docFile, setDocFile] = useState(null); // { name, size, dataUrl }
	const [docForensic, setDocForensic] = useState(true);

	const [coFreePreview, setCoFreePreview] = useState(true);
	const [coDocType, setCoDocType] = useState("CC");
	const [coDocNumber, setCoDocNumber] = useState("10000001");

	const [ocrFile, setOcrFile] = useState(null);
	const [ocrDocType, setOcrDocType] = useState("CC");

	const [faceFile, setFaceFile] = useState(null);
	const [faceOs, setFaceOs] = useState("DESKTOP");
	const [faceMinScore, setFaceMinScore] = useState("0.6");
	const [cameraActive, setCameraActive] = useState(false);
	const [cameraError, setCameraError] = useState("");

	const [ofacName, setOfacName] = useState("John Doe");

	const [uploadErr, setUploadErr] = useState("");
	const [isRunning, setIsRunning] = useState(false);
	const [resultsByTab, setResultsByTab] = useState({});

	const copyTimerRef = useRef(null);
	const abortRef = useRef(null);
	const videoRef = useRef(null);
	const streamRef = useRef(null);
	const docInputRef = useRef(null);
	const ocrInputRef = useRef(null);
	const faceInputRef = useRef(null);

	const stopCamera = useCallback(() => {
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((t) => t.stop());
			streamRef.current = null;
		}
		setCameraActive(false);
	}, []);

	useEffect(() => {
		return () => {
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
			if (abortRef.current) abortRef.current.abort();
			stopCamera();
		};
	}, [stopCamera]);

	useEffect(() => {
		if (activeTab !== "faceLiveness" && cameraActive) {
			stopCamera();
		}
	}, [activeTab, cameraActive, stopCamera]);

	const handleImagePick = useCallback((file, setter) => {
		setUploadErr("");
		if (!file) return;
		const isImg =
			file.type.startsWith("image/") || /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name);
		if (!isImg) {
			setUploadErr("Please select a JPEG, PNG, WebP, or HEIC image file.");
			return;
		}
		if (file.size > MAX_UPLOAD_BYTES) {
			setUploadErr("Image exceeds 5 MB browser limit. Please resize or compress it first.");
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			setter({
				name: file.name,
				size: file.size,
				dataUrl: typeof reader.result === "string" ? reader.result : "",
			});
		};
		reader.readAsDataURL(file);
	}, []);

	const startCamera = useCallback(async () => {
		setCameraError("");
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setCameraError(copy.cameraError);
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: { facingMode: "user", width: { ideal: 720 }, height: { ideal: 720 } },
				audio: false,
			});
			streamRef.current = stream;
			setCameraActive(true);
			requestAnimationFrame(() => {
				if (videoRef.current) {
					videoRef.current.srcObject = stream;
					videoRef.current.play().catch(() => {});
				}
			});
		} catch {
			setCameraError(copy.cameraError);
		}
	}, [copy.cameraError]);

	const captureSnapshot = useCallback(() => {
		const video = videoRef.current;
		if (!video || !video.videoWidth) return;
		const canvas = document.createElement("canvas");
		canvas.width = video.videoWidth;
		canvas.height = video.videoHeight;
		const ctx = canvas.getContext("2d");
		ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
		const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
		setFaceFile({
			name: "camera-selfie.jpg",
			size: Math.round((dataUrl.length * 3) / 4),
			dataUrl,
		});
		stopCamera();
	}, [stopCamera]);

	// Build request descriptor + copyable snippets for current tab
	const requestSpec = useMemo(() => {
		if (activeTab === "docLiveness") {
			const bodyPreview = {
				image: docFile ? `<base64:${docFile.name}>` : "<base64-document-image>",
				validateScreenReplay: true,
				validatePrintedCopy: true,
				validatePortraitSubstitution: true,
				validateDigitalManipulation: true,
				screenReplayCalibration: "REGULAR",
				printedCopyCalibration: "REGULAR",
				portraitSubstitutionCalibration: "HARD",
				digitalManipulationCalibration: "HARD",
				includeForensicReport: docForensic,
			};
			return {
				method: "POST",
				path: "/v2/document-liveness",
				url: "https://api.verifik.co/v2/document-liveness",
				requiresAuth: true,
				ready: Boolean(docFile?.dataUrl),
				bodyPreview,
				buildBody: () => ({
					...bodyPreview,
					image: docFile.dataUrl,
				}),
			};
		}

		if (activeTab === "colombiaId") {
			const params = new URLSearchParams({
				documentType: coDocType,
				documentNumber: coDocNumber.trim(),
			});
			const path = coFreePreview ? "/v2/co/public/cedula" : "/v2/co/cedula";
			return {
				method: "GET",
				path,
				url: `https://api.verifik.co${path}?${params.toString()}`,
				requiresAuth: !coFreePreview,
				ready: Boolean(coDocNumber.trim()),
				queryPreview: { documentType: coDocType, documentNumber: coDocNumber.trim() },
			};
		}

		if (activeTab === "ocrScanAgent") {
			const bodyPreview = {
				image: ocrFile ? `<base64:${ocrFile.name}>` : "<base64-document-image>",
				...(ocrDocType.trim() ? { documentType: ocrDocType.trim() } : {}),
			};
			return {
				method: "POST",
				path: "/v2/ocr/scan-agent",
				url: "https://api.verifik.co/v2/ocr/scan-agent",
				requiresAuth: true,
				ready: Boolean(ocrFile?.dataUrl),
				bodyPreview,
				buildBody: () => ({
					...bodyPreview,
					image: ocrFile.dataUrl,
				}),
			};
		}

		if (activeTab === "faceLiveness") {
			const parsedMin = Number(faceMinScore);
			const minScore = Number.isFinite(parsedMin) ? parsedMin : 0.6;
			const bodyPreview = {
				os: faceOs,
				image: faceFile ? `<base64:${faceFile.name}>` : "<base64-selfie-image>",
				liveness_min_score: minScore,
			};
			return {
				method: "POST",
				path: "/v2/face-recognition/liveness",
				url: "https://api.verifik.co/v2/face-recognition/liveness",
				requiresAuth: true,
				ready: Boolean(faceFile?.dataUrl),
				bodyPreview,
				buildBody: () => ({
					...bodyPreview,
					image: faceFile.dataUrl,
				}),
			};
		}

		// OFAC
		const params = new URLSearchParams({ fullName: ofacName.trim() });
		return {
			method: "GET",
			path: "/v2/ofac",
			url: `https://api.verifik.co/v2/ofac?${params.toString()}`,
			requiresAuth: true,
			ready: Boolean(ofacName.trim()),
			queryPreview: { fullName: ofacName.trim() },
		};
	}, [
		activeTab,
		coDocNumber,
		coDocType,
		coFreePreview,
		docFile,
		docForensic,
		faceFile,
		faceMinScore,
		faceOs,
		ocrDocType,
		ocrFile,
		ofacName,
	]);

	const snippets = useMemo(() => {
		const authHeaderCurl = requestSpec.requiresAuth
			? `  -H "Authorization: Bearer $VERIFIK_TOKEN" \\\n`
			: "";
		if (requestSpec.method === "GET") {
			const curl = `curl -X GET "${requestSpec.url}" \\\n${authHeaderCurl}  -H "Accept: application/json"`;
			const nodeHeaders = requestSpec.requiresAuth
				? `{\n    Accept: "application/json",\n    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,\n  }`
				: `{ Accept: "application/json" }`;
			const node = `const res = await fetch("${requestSpec.url}", {\n  headers: ${nodeHeaders},\n});\nconsole.log(await res.json());`;
			const pyHeaders = requestSpec.requiresAuth
				? `{"Accept": "application/json", "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"}`
				: `{"Accept": "application/json"}`;
			const python = `import os, requests\n\nres = requests.get(\n    "${requestSpec.url}",\n    headers=${pyHeaders},\n    timeout=25,\n)\nprint(res.json())`;
			return { curl, node, python };
		}

		const jsonBody = JSON.stringify(requestSpec.bodyPreview, null, 2);
		const curl = `curl -X POST "${requestSpec.url}" \\\n  -H "Content-Type: application/json" \\\n${authHeaderCurl}  -d '${jsonBody}'`;
		const node = `const res = await fetch("${requestSpec.url}", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json",\n    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,\n  },\n  body: JSON.stringify(${jsonBody}),\n});\nconsole.log(await res.json());`;
		const pyJson = jsonBody
			.replace(/\btrue\b/g, "True")
			.replace(/\bfalse\b/g, "False")
			.replace(/\bnull\b/g, "None");
		const python = `import os, requests\n\nres = requests.post(\n    "${requestSpec.url}",\n    headers={\n        "Content-Type": "application/json",\n        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",\n    },\n    json=${pyJson},\n    timeout=30,\n)\nprint(res.json())`;
		return { curl, node, python };
	}, [requestSpec]);

	const activeResult = resultsByTab[activeTab] || null;
	const highlightedResponse = useMemo(
		() => (activeResult?.body ? renderHighlightedJson(activeResult.body) : null),
		[activeResult]
	);

	const activeCopyText = useMemo(() => {
		if (outTab === "curl") return snippets.curl;
		if (outTab === "node") return snippets.node;
		if (outTab === "python") return snippets.python;
		return activeResult?.body ? JSON.stringify(activeResult.body, null, 2) : snippets.curl;
	}, [activeResult, outTab, snippets]);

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

	const canRun =
		!isRunning && requestSpec.ready && (!requestSpec.requiresAuth || (isConnected && Boolean(token)));

	const handleRun = useCallback(async () => {
		if (!canRun) return;
		if (abortRef.current) abortRef.current.abort();
		const controller = new AbortController();
		abortRef.current = controller;

		setIsRunning(true);
		setOutTab("response");

		const headers = { Accept: "application/json" };
		if (requestSpec.requiresAuth) {
			headers.Authorization = `Bearer ${token.trim()}`;
		}
		const init = {
			method: requestSpec.method,
			headers,
			signal: controller.signal,
		};
		if (requestSpec.method === "POST") {
			headers["Content-Type"] = "application/json";
			init.body = JSON.stringify(requestSpec.buildBody());
		}

		const started = performance.now();
		try {
			const res = await fetch(requestSpec.url, init);
			const latencyMs = Math.round(performance.now() - started);
			const text = await res.text();
			let parsed;
			try {
				parsed = JSON.parse(text);
			} catch {
				parsed = { raw: text };
			}
			setResultsByTab((prev) => ({
				...prev,
				[activeTab]: {
					status: res.status,
					ok: res.ok,
					latencyMs,
					body: parsed,
					error: res.ok ? null : parsed?.message || parsed?.code || `HTTP ${res.status}`,
				},
			}));
		} catch (err) {
			if (err?.name === "AbortError") return;
			const latencyMs = Math.round(performance.now() - started);
			setResultsByTab((prev) => ({
				...prev,
				[activeTab]: {
					status: 0,
					ok: false,
					latencyMs,
					body: null,
					error:
						err?.message ||
						"Network or CORS error reaching api.verifik.co. Copy the cURL tab to test directly from your terminal.",
				},
			}));
		} finally {
			setIsRunning(false);
		}
	}, [activeTab, canRun, requestSpec, token]);

	const TABS = [
		{ id: "docLiveness", label: copy.tabs.docLiveness, Icon: FileCheck2 },
		{ id: "colombiaId", label: copy.tabs.colombiaId, Icon: IdCard, badge: copy.freeBadge },
		{ id: "ocrScanAgent", label: copy.tabs.ocrScanAgent, Icon: ScanLine },
		{ id: "faceLiveness", label: copy.tabs.faceLiveness, Icon: ScanFace },
		{ id: "ofac", label: copy.tabs.ofac, Icon: ShieldAlert },
	];

	return (
		<section className={styles.studio} aria-label="Run Real Verifik API Demos">
			<div className={styles.header}>
				<div>
					<span className={styles.eyebrow}>
						<Zap size={13} aria-hidden="true" />
						<span>{copy.eyebrow}</span>
					</span>
					<h2 className={styles.title}>{copy.title}</h2>
					<p className={styles.subtitle}>{copy.subtitle}</p>
				</div>
				<div className={styles.sandboxPill}>
					<Sparkles size={14} aria-hidden="true" />
					<span>{copy.sandboxTip}</span>
				</div>
			</div>

			{/* Shared Auth Bar */}
			<div className={styles.authWrap}>
				<VerifikAuthBar />
			</div>

			{/* 5 Runnable Demo Tabs */}
			<div className={styles.tabBar} role="tablist" aria-label="Live API demo flows">
				{TABS.map(({ id, label, Icon, badge }) => {
					const active = id === activeTab;
					return (
						<button
							key={id}
							type="button"
							role="tab"
							aria-selected={active}
							className={`${styles.tabBtn} ${active ? styles.tabBtnActive : ""}`}
							onClick={() => {
								setActiveTab(id);
								setUploadErr("");
							}}
						>
							<Icon size={15} aria-hidden="true" />
							<span>{label}</span>
							{badge ? <span className={styles.freeTag}>{badge}</span> : null}
						</button>
					);
				})}
			</div>

			{/* 2-Column Interactive Workspace */}
			<div className={styles.workspace}>
				<div className={styles.formCol}>
					<div className={styles.flowHeader}>
						<div className={styles.endpointLine}>
							<span
								className={`${styles.methodBadge} ${
									requestSpec.method === "GET" ? styles.methodGet : styles.methodPost
								}`}
							>
								{requestSpec.method}
							</span>
							<span>{requestSpec.path}</span>
						</div>
						<p className={styles.flowDesc}>
							{copy.descriptions?.[activeTab] || COPY.en.descriptions[activeTab]}
						</p>
					</div>

					{/* TAB 1: Document Liveness */}
					{activeTab === "docLiveness" ? (
						<>
							<div
								className={styles.uploadBox}
								onClick={() => docInputRef.current?.click()}
								role="button"
								tabIndex={0}
								onKeyDown={(e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault();
										docInputRef.current?.click();
									}
								}}
							>
								<input
									ref={docInputRef}
									type="file"
									accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
									className={styles.hiddenInput}
									onChange={(e) => handleImagePick(e.target.files?.[0], setDocFile)}
								/>
								<div className={styles.uploadLeft}>
									{docFile?.dataUrl ? (
										<img src={docFile.dataUrl} alt="Document preview" className={styles.previewThumb} />
									) : (
										<span className={styles.uploadIcon}>
											<Upload size={18} aria-hidden="true" />
										</span>
									)}
									<div>
										<span className={styles.uploadTitle}>
											{docFile ? docFile.name : copy.uploadPrompt}
										</span>
										<span className={styles.uploadSub}>
											{docFile
												? `${Math.round(docFile.size / 1024)} KB · Base64 ready`
												: copy.uploadSub}
										</span>
									</div>
								</div>
								{docFile ? (
									<button
										type="button"
										className={styles.clearImgBtn}
										onClick={(e) => {
											e.stopPropagation();
											setDocFile(null);
											if (docInputRef.current) docInputRef.current.value = "";
										}}
									>
										<Trash2 size={13} aria-hidden="true" />
									</button>
								) : null}
							</div>

							<label className={styles.checkRow}>
								<input
									type="checkbox"
									checked={docForensic}
									onChange={(e) => setDocForensic(e.target.checked)}
								/>
								<span>
									<code>includeForensicReport: true</code> (AI forensic summary · ~6s latency)
								</span>
							</label>

							<a className={styles.jumpLink} href="#document-liveness-lab">
								<ArrowDownRight size={14} aria-hidden="true" />
								<span>{copy.jumpLab}</span>
							</a>
						</>
					) : null}

					{/* TAB 2: Colombia ID / eKYC */}
					{activeTab === "colombiaId" ? (
						<>
							<div className={styles.freeToggleCard}>
								<div>
									<div className={styles.freeToggleTitle}>
										<Sparkles size={14} aria-hidden="true" />
										<span>{copy.freePreviewLabel}</span>
									</div>
									<p className={styles.freeToggleSub}>{copy.freePreviewSub}</p>
								</div>
								<button
									type="button"
									role="switch"
									aria-checked={coFreePreview}
									aria-label={copy.freePreviewLabel}
									className={`${styles.switchBtn} ${coFreePreview ? styles.switchBtnOn : ""}`}
									onClick={() => setCoFreePreview((prev) => !prev)}
								>
									<span className={styles.switchKnob} />
								</button>
							</div>

							<div className={styles.fieldGrid}>
								<div className={styles.field}>
									<label className={styles.fieldLabel} htmlFor="demo-co-type">
										<span>documentType</span>
										<span className={styles.reqBadge}>{copy.required}</span>
									</label>
									<select
										id="demo-co-type"
										className={styles.select}
										value={coDocType}
										onChange={(e) => setCoDocType(e.target.value)}
									>
										<option value="CC">CC — Cédula de Ciudadanía</option>
										<option value="PPT">PPT — Permiso por Protección Temporal</option>
									</select>
								</div>

								<div className={styles.field}>
									<label className={styles.fieldLabel} htmlFor="demo-co-num">
										<span>documentNumber</span>
										<span className={styles.reqBadge}>{copy.required}</span>
									</label>
									<input
										id="demo-co-num"
										type="text"
										className={styles.input}
										value={coDocNumber}
										onChange={(e) => setCoDocNumber(e.target.value)}
										placeholder="10000001"
									/>
									<span className={styles.fieldHint}>{copy.coHint}</span>
								</div>
							</div>
						</>
					) : null}

					{/* TAB 3: OCR Scan Agent */}
					{activeTab === "ocrScanAgent" ? (
						<>
							<div
								className={styles.uploadBox}
								onClick={() => ocrInputRef.current?.click()}
								role="button"
								tabIndex={0}
								onKeyDown={(e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault();
										ocrInputRef.current?.click();
									}
								}}
							>
								<input
									ref={ocrInputRef}
									type="file"
									accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
									className={styles.hiddenInput}
									onChange={(e) => handleImagePick(e.target.files?.[0], setOcrFile)}
								/>
								<div className={styles.uploadLeft}>
									{ocrFile?.dataUrl ? (
										<img src={ocrFile.dataUrl} alt="OCR document preview" className={styles.previewThumb} />
									) : (
										<span className={styles.uploadIcon}>
											<ImageIcon size={18} aria-hidden="true" />
										</span>
									)}
									<div>
										<span className={styles.uploadTitle}>
											{ocrFile ? ocrFile.name : copy.uploadPrompt}
										</span>
										<span className={styles.uploadSub}>
											{ocrFile
												? `${Math.round(ocrFile.size / 1024)} KB · Base64 ready`
												: copy.uploadSub}
										</span>
									</div>
								</div>
								{ocrFile ? (
									<button
										type="button"
										className={styles.clearImgBtn}
										onClick={(e) => {
											e.stopPropagation();
											setOcrFile(null);
											if (ocrInputRef.current) ocrInputRef.current.value = "";
										}}
									>
										<Trash2 size={13} aria-hidden="true" />
									</button>
								) : null}
							</div>

							<div className={styles.field}>
								<label className={styles.fieldLabel} htmlFor="demo-ocr-type">
									<span>documentType</span>
									<span className={styles.optBadge}>{copy.optional}</span>
								</label>
								<input
									id="demo-ocr-type"
									type="text"
									className={styles.input}
									value={ocrDocType}
									onChange={(e) => setOcrDocType(e.target.value)}
									placeholder="CC, DNI, INE, PA..."
								/>
							</div>
						</>
					) : null}

					{/* TAB 4: Face Liveness */}
					{activeTab === "faceLiveness" ? (
						<>
							<div className={styles.cameraActions}>
								<button
									type="button"
									className={styles.secondaryBtn}
									onClick={() => faceInputRef.current?.click()}
								>
									<Upload size={14} aria-hidden="true" />
									<span>{copy.uploadPrompt}</span>
								</button>
								{!cameraActive ? (
									<button
										type="button"
										className={styles.secondaryBtn}
										onClick={startCamera}
									>
										<Camera size={14} aria-hidden="true" />
										<span>{copy.openCamera}</span>
									</button>
								) : (
									<button
										type="button"
										className={styles.secondaryBtn}
										onClick={stopCamera}
									>
										<X size={14} aria-hidden="true" />
										<span>{copy.closeCamera}</span>
									</button>
								)}
							</div>

							<input
								ref={faceInputRef}
								type="file"
								accept="image/jpeg,image/png,image/webp"
								className={styles.hiddenInput}
								onChange={(e) => handleImagePick(e.target.files?.[0], setFaceFile)}
							/>

							{cameraActive ? (
								<div className={styles.cameraStage}>
									<video
										ref={videoRef}
										playsInline
										muted
										className={styles.cameraVideo}
									/>
									<button
										type="button"
										className={styles.runBtn}
										onClick={captureSnapshot}
									>
										<Camera size={15} aria-hidden="true" />
										<span>{copy.takeSnapshot}</span>
									</button>
								</div>
							) : null}

							{faceFile?.dataUrl ? (
								<div className={styles.uploadBox} style={{ cursor: "default" }}>
									<div className={styles.uploadLeft}>
										<img
											src={faceFile.dataUrl}
											alt="Selfie preview"
											className={styles.previewThumb}
										/>
										<div>
											<span className={styles.uploadTitle}>{faceFile.name}</span>
											<span className={styles.uploadSub}>
												{Math.round(faceFile.size / 1024)} KB · Base64 ready
											</span>
										</div>
									</div>
									<button
										type="button"
										className={styles.clearImgBtn}
										onClick={() => {
											setFaceFile(null);
											if (faceInputRef.current) faceInputRef.current.value = "";
										}}
									>
										<Trash2 size={13} aria-hidden="true" />
									</button>
								</div>
							) : null}

							{cameraError ? (
								<p className={styles.inlineError} role="alert">
									{cameraError}
								</p>
							) : null}

							<div className={styles.fieldGrid}>
								<div className={styles.field}>
									<label className={styles.fieldLabel} htmlFor="demo-face-os">
										<span>os</span>
										<span className={styles.reqBadge}>{copy.required}</span>
									</label>
									<select
										id="demo-face-os"
										className={styles.select}
										value={faceOs}
										onChange={(e) => setFaceOs(e.target.value)}
									>
										<option value="DESKTOP">DESKTOP</option>
										<option value="IOS">IOS</option>
										<option value="ANDROID">ANDROID</option>
									</select>
								</div>
								<div className={styles.field}>
									<label className={styles.fieldLabel} htmlFor="demo-face-score">
										<span>liveness_min_score</span>
										<span className={styles.optBadge}>{copy.optional}</span>
									</label>
									<input
										id="demo-face-score"
										type="number"
										step="0.05"
										min="0.1"
										max="0.99"
										className={styles.input}
										value={faceMinScore}
										onChange={(e) => setFaceMinScore(e.target.value)}
									/>
								</div>
							</div>
						</>
					) : null}

					{/* TAB 5: Global Sanctions / OFAC */}
					{activeTab === "ofac" ? (
						<>
							<div className={styles.field}>
								<label className={styles.fieldLabel} htmlFor="demo-ofac-name">
									<span>fullName</span>
									<span className={styles.reqBadge}>{copy.required}</span>
								</label>
								<input
									id="demo-ofac-name"
									type="text"
									className={styles.input}
									value={ofacName}
									onChange={(e) => setOfacName(e.target.value)}
									placeholder="John Doe"
								/>
							</div>
							<div className={styles.chipRow}>
								{["John Doe", "Nicolás Maduro"].map((sample) => (
									<button
										key={sample}
										type="button"
										className={styles.quickFillChip}
										onClick={() => setOfacName(sample)}
									>
										{copy.tryPrefix} &ldquo;{sample}&rdquo;
									</button>
								))}
							</div>
						</>
					) : null}

					{uploadErr ? (
						<p className={styles.inlineError} role="alert">
							{uploadErr}
						</p>
					) : null}

					<button
						type="button"
						className={styles.runBtn}
						disabled={!canRun}
						onClick={handleRun}
					>
						{isRunning ? (
							<Loader2 size={16} className={styles.spin} aria-hidden="true" />
						) : (
							<Play size={16} aria-hidden="true" />
						)}
						<span>{isRunning ? copy.running : copy.run}</span>
					</button>

					<p className={styles.creditNotice}>
						{!requestSpec.requiresAuth
							? copy.freeNotice
							: !isConnected
								? copy.needAuth
								: copy.creditNotice}
					</p>
				</div>

				{/* Right Output Terminal */}
				<div className={styles.outputCol}>
					<div className={styles.outputBar}>
						<div className={styles.outTabs} role="tablist" aria-label="Output format">
							<button
								type="button"
								role="tab"
								aria-selected={outTab === "response"}
								className={`${styles.outTab} ${outTab === "response" ? styles.outTabActive : ""}`}
								onClick={() => setOutTab("response")}
							>
								{copy.responseTab}
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outTab === "curl"}
								className={`${styles.outTab} ${outTab === "curl" ? styles.outTabActive : ""}`}
								onClick={() => setOutTab("curl")}
							>
								cURL
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outTab === "node"}
								className={`${styles.outTab} ${outTab === "node" ? styles.outTabActive : ""}`}
								onClick={() => setOutTab("node")}
							>
								Node.js
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outTab === "python"}
								className={`${styles.outTab} ${outTab === "python" ? styles.outTabActive : ""}`}
								onClick={() => setOutTab("python")}
							>
								Python
							</button>
						</div>

						<div className={styles.outMetaRow}>
							{activeResult ? (
								<>
									<span
										className={`${styles.statusPill} ${
											activeResult.ok ? styles.statusOk : styles.statusErr
										}`}
									>
										{activeResult.status ? `HTTP ${activeResult.status}` : "NET ERR"}
									</span>
									<span className={styles.latencyText}>{activeResult.latencyMs}ms</span>
								</>
							) : null}
							<button
								type="button"
								className={`${styles.copyBtn} ${copied ? styles.copyBtnCopied : ""}`}
								onClick={handleCopy}
							>
								{copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
								<span>{copied ? copy.copied : copy.copy}</span>
							</button>
						</div>
					</div>

					{outTab === "response" && activeResult?.error ? (
						<div className={styles.errorBanner} role="alert">
							<div>
								<strong>
									{activeResult.status ? `HTTP ${activeResult.status}` : "Network / CORS Error"}:
								</strong>{" "}
								{activeResult.error}
							</div>
							<div className={styles.errorActions}>
								{activeResult.status === 401 ? (
									<button
										type="button"
										className={styles.errorActionBtn}
										onClick={() => openConnectModal("smart-agent")}
									>
										{copy.reconnect}
									</button>
								) : null}
								{activeResult.status === 403 || activeResult.status === 409 ? (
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

					{outTab === "response" && !highlightedResponse ? (
						<div className={styles.idleBox}>
							<strong>{copy.idleTitle}</strong>
							<span>{copy.idleBody}</span>
						</div>
					) : (
						<pre className={styles.codeOut}>
							<code>
								{outTab === "curl"
									? snippets.curl
									: outTab === "node"
										? snippets.node
										: outTab === "python"
											? snippets.python
											: highlightedResponse}
							</code>
						</pre>
					)}

					<div className={styles.outFooter}>
						<span>Target: {requestSpec.method} {requestSpec.path}</span>
						<Link to={docLinkFor(locale, activeTab)}>{copy.openDocs}</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
