import React from "react";
import { useLocation } from "@docusaurus/router";
import { Card } from "@site/src/components/Card";
import { Braces, Bot, FileChartColumn, FileCheck2, KeyRound, Layers3, ScanFace, ScanLine, ScanSearch, ShieldCheck } from "lucide-react";

const COPY = {
	es: {
		title: "Una plataforma de verificación, múltiples superficies",
		lede: "Usa el portal sin código, embebe un flujo alojado, integra las APIs REST o conecta Verifik a tu agente con MCP.",
		ctaTitle: "¿Estás construyendo una integración?",
		ctaText: "Empieza con el catálogo y completa tu primera solicitud con REST o MCP.",
		cta: "Empezar con IA / MCP",
		choose: "Elige lo que necesitas",
		cards: [
			["Descubre", "SmartCheck", "Busca y prueba APIs de identidad, empresas, vehículos, antecedentes y registros especializados."],
			["Incorpora", "SmartEnroll", "Crea onboarding KYC con documentos, biometría, validaciones y revisión humana."],
			["Autentica", "SmartAccess", "Configura login sin contraseña, passkeys, OTP, MFA, OIDC y sesiones."],
			["Extrae", "SmartScan", "Convierte documentos y códigos en datos estructurados listos para validar."],
			["Automatiza", "SmartBatch", "Ejecuta verificaciones en lote, encadena pasos y monitorea costo y progreso."],
			["Decide", "SmartReports", "Genera reportes HTML/PDF puntuados con plantillas, webhooks y entrega."],
			["Autenticidad", "Vivacidad de Documentos", "Detecta reproducción en pantalla, copias impresas, sustitución de retrato y manipulación digital en una sola llamada."],
			["Biometría", "Biometría y Vivacidad Facial", "Ejecuta vivacidad facial pasiva iBeta Nivel 2, comparación 1:1, búsqueda 1:N y pruebas de conocimiento cero."],
			["Construye", "APIs REST", "Integra endpoints directamente desde tu backend con autenticación por cuenta."],
			["Usa IA", "MCP", "Conecta Claude, Cursor, VS Code y otros clientes MCP al catálogo Verifik."],
		],
	},
	fr: {
		title: "Une plateforme de vérification, plusieurs surfaces",
		lede: "Utilisez le portail sans code, un flux hébergé, les API REST ou connectez Verifik à votre agent avec MCP.",
		ctaTitle: "Vous construisez une intégration ?",
		ctaText: "Commencez par le catalogue et réalisez votre première requête avec REST ou MCP.",
		cta: "Commencer avec l’IA / MCP",
		choose: "Choisissez ce dont vous avez besoin",
		cards: [
			["Découvrir", "SmartCheck", "Recherchez et testez des API d’identité, d’entreprises, de véhicules et d’antécédents."],
			["Onboarder", "SmartEnroll", "Créez un parcours KYC avec documents, biométrie, validations et revue humaine."],
			["Authentifier", "SmartAccess", "Ajoutez passkeys, OTP, MFA, OIDC, sessions et connexion sans mot de passe."],
			["Extraire", "SmartScan", "Transformez documents et codes-barres en données structurées."],
			["Automatiser", "SmartBatch", "Exécutez des vérifications en lot, chaînez les étapes et suivez les coûts."],
			["Décider", "SmartReports", "Générez des dossiers HTML/PDF scorés avec modèles, webhooks et livraison."],
			["Authenticité", "Document Liveness", "Détectez rediffusions d’écran, copies imprimées, remplacements de portrait et retouches numériques en un appel."],
			["Biométrie", "Biométrie faciale", "Exécutez la détection de vivacité faciale iBeta niveau 2, la comparaison 1:1 et la recherche 1:N."],
			["Construire", "API REST", "Intégrez directement les endpoints depuis votre backend."],
			["Avec l’IA", "MCP", "Connectez Claude, Cursor, VS Code et vos clients MCP au catalogue Verifik."],
		],
	},
	pt: {
		title: "Uma plataforma de verificação, várias interfaces",
		lede: "Use o portal sem código, um fluxo hospedado, as APIs REST ou conecte o Verifik ao seu agente com MCP.",
		ctaTitle: "Está construindo uma integração?",
		ctaText: "Comece pelo catálogo e conclua a primeira requisição com REST ou MCP.",
		cta: "Começar com IA / MCP",
		choose: "Escolha o que você precisa",
		cards: [
			["Explorar", "SmartCheck", "Pesquise e teste APIs de identidade, empresas, veículos e antecedentes."],
			["Onboarding", "SmartEnroll", "Crie jornadas KYC com documentos, biometria, validações e revisão humana."],
			["Autenticar", "SmartAccess", "Configure passkeys, OTP, MFA, OIDC, sessões e login sem senha."],
			["Extrair", "SmartScan", "Transforme documentos e códigos em dados estruturados para validação."],
			["Automatizar", "SmartBatch", "Execute verificações em lote, encadeie etapas e acompanhe custo e progresso."],
			["Decidir", "SmartReports", "Gere relatórios HTML/PDF com score, modelos, webhooks e entrega."],
			["Autenticidade", "Document Liveness", "Detecte reprodução em tela, cópias impressas, substituição de retrato e edição digital em uma única chamada."],
			["Biometria", "Biometria Facial", "Execute prova de vida facial iBeta Nível 2, comparação 1:1 e busca facial 1:N."],
			["Construir", "APIs REST", "Integre endpoints diretamente do seu backend com credenciais por conta."],
			["Usar IA", "MCP", "Conecte Claude, Cursor, VS Code e outros clientes MCP ao catálogo."],
		],
	},
	ko: {
		title: "하나의 검증 플랫폼, 여러 통합 방식",
		lede: "노코드 포털, 호스팅 흐름, REST API 또는 MCP 에이전트 연결 중 원하는 방식을 사용하세요.",
		ctaTitle: "통합을 시작하시나요?",
		ctaText: "카탈로그에서 시작해 REST 또는 MCP로 첫 요청을 완료하세요.",
		cta: "AI / MCP 시작하기",
		choose: "필요한 기능 선택",
		cards: [
			["탐색", "SmartCheck", "신원, 기업, 차량, 배경 조사 API를 검색하고 테스트합니다."],
			["등록", "SmartEnroll", "문서, 생체 인증, 검증 및 수동 검토가 포함된 KYC 흐름을 만듭니다."],
			["인증", "SmartAccess", "패스키, OTP, MFA, OIDC 및 서버 세션 로그인 기능을 구성합니다."],
			["추출", "SmartScan", "문서와 바코드를 검증 가능한 구조화 데이터로 변환합니다."],
			["자동화", "SmartBatch", "파일 또는 API로 반복 검증을 실행하고 비용과 진행 상황을 추적합니다."],
			["의사결정", "SmartReports", "템플릿, 웹훅 및 전달 기능이 있는 점수 기반 HTML/PDF 보고서를 생성합니다."],
			["문서 진위", "Document Liveness", "단일 API 호출로 화면 재촬영, 인쇄 사본, 사진 교체 및 디지털 위변조를 탐지합니다."],
			["생체 인증", "얼굴 생체 인식", "iBeta 레벨 2 얼굴 라이브니스, 1:1 비교 및 1:N 검색 API를 제공합니다."],
			["구축", "REST API", "계정별 인증으로 백엔드에서 직접 엔드포인트를 통합합니다."],
			["AI", "MCP", "Claude, Cursor, VS Code 및 MCP 클라이언트를 Verifik에 연결합니다."],
		],
	},
	ja: {
		title: "1 つの検証プラットフォーム、複数の利用方法",
		lede: "ノーコードポータル、ホステッドフロー、REST API、または MCP エージェント接続から選べます。",
		ctaTitle: "統合を始めますか？",
		ctaText: "カタログから開始し、REST または MCP で最初のリクエストを完了します。",
		cta: "AI / MCP で開始",
		choose: "必要な機能を選ぶ",
		cards: [
			["探索", "SmartCheck", "本人確認、企業、車両、身元調査 API を検索してテストします。"],
			["オンボード", "SmartEnroll", "書類、バイオメトリクス、検証、手動レビューを含む KYC フローを作成します。"],
			["認証", "SmartAccess", "パスキー、OTP、MFA、OIDC、セッションを構成します。"],
			["抽出", "SmartScan", "文書やバーコードを構造化データに変換します。"],
			["自動化", "SmartBatch", "繰り返し検証をバッチ実行し、コストと進捗を監視します。"],
			["判断", "SmartReports", "テンプレート、Webhook、配信機能付きのスコアレポートを生成します。"],
			["書類真贋", "Document Liveness", "画面リプレイ、印刷コピー、顔写真差し替え、デジタル改ざんを 1 回の API 呼び出しで検出します。"],
			["生体認証", "顔生体認証", "iBeta レベル 2 の顔ライブネス検知、1:1 照合、1:N 検索 API を提供します。"],
			["開発", "REST API", "アカウント単位の認証でバックエンドから直接連携します。"],
			["AI", "MCP", "Claude、Cursor、VS Code などの MCP クライアントを接続します。"],
		],
	},
	"zh-CN": {
		title: "一个验证平台，多种接入方式",
		lede: "使用无代码门户、托管流程、REST API，或通过 MCP 将 Verifik 连接到您的智能体。",
		ctaTitle: "正在构建集成？",
		ctaText: "从目录开始，通过 REST 或 MCP 完成第一次请求。",
		cta: "使用 AI / MCP 开始",
		choose: "选择所需功能",
		cards: [
			["探索", "SmartCheck", "搜索并测试身份、企业、车辆和背景调查 API。"],
			["入驻", "SmartEnroll", "创建包含证件、生物识别、验证和人工复核的 KYC 流程。"],
			["认证", "SmartAccess", "配置通行密钥、OTP、MFA、OIDC 和服务端会话登录。"],
			["提取", "SmartScan", "将文档和条码转换为可验证的结构化数据。"],
			["自动化", "SmartBatch", "从文件或 API 运行重复验证，并监控成本和进度。"],
			["决策", "SmartReports", "生成带评分、模板、Webhook 和交付功能的 HTML/PDF 报告。"],
			["证件防伪", "Document Liveness", "单次 API 调用即可检测屏幕翻拍、打印复印件、人像替换和数字篡改，并支持可选取证报告。"],
			["生物识别", "人脸生物识别", "提供 iBeta Level 2 人脸活体检测、1:1 人脸比对与 1:N 检索 API。"],
			["开发", "REST API", "使用账户级凭证从后端直接接入端点。"],
			["AI", "MCP", "将 Claude、Cursor、VS Code 等 MCP 客户端连接到 Verifik。"],
		],
	},
};

const ICONS = [ScanSearch, ShieldCheck, KeyRound, ScanLine, Layers3, FileChartColumn, FileCheck2, ScanFace, Braces, Bot];

function localeFromPath(pathname) {
	const match = pathname.match(/^\/verifik-(es|fr|pt|ko|ja|zh)\//);
	return match ? (match[1] === "zh" ? "zh-CN" : match[1]) : "en";
}

export default function LocalizedOverview() {
	const { pathname } = useLocation();
	const locale = localeFromPath(pathname);
	const prefix = `/verifik-${locale === "zh-CN" ? "zh" : locale}`;
	const copy = COPY[locale] || COPY.es;
	const links = locale === "es"
		? [
			"/verifik-es/verificacion-inteligente",
			"/verifik-es/smartenroll",
			"/verifik-es/acceso-inteligente",
			"/verifik-es/ocr-engines/scan-gpt",
			"/verifik-es/smart-batch",
			"/verifik-es/smart-reports",
			"/verifik-es/resources/vivacidad-documentos",
			"/verifik-es/deteccion-vitalidad",
			"/verifik-es/api-reference/overview",
			"/verifik-es/ai/mcp",
		]
		: [
			`${prefix}/smartcheck`,
			`${prefix}/smartenroll`,
			`${prefix}/smartaccess`,
			`${prefix}/ocr-engines/scan-gpt`,
			`${prefix}/smart-batch`,
			`${prefix}/smart-reports`,
			`${prefix}/resources/document-liveness`,
			`${prefix}/biometrics/liveness`,
			`${prefix}/api-reference/overview`,
			`${prefix}/ai/mcp`,
		];

	return (
		<>
			<h1>{copy.title}</h1>
			<p>{copy.lede}</p>
			<div className="docs-intro-highlight">
				<div>
					<strong>{copy.ctaTitle}</strong>
					<span>{copy.ctaText}</span>
				</div>
				<a href={locale === "es" ? "/verifik-es/ai/mcp" : `${prefix}/ai/mcp`}>{copy.cta} <span aria-hidden="true">→</span></a>
			</div>
			<h2>{copy.choose}</h2>
			{[0, 2, 4, 6, 8].map((start) => (
				<div className="row" key={start}>
					{copy.cards.slice(start, start + 2).map(([eyebrow, title, description], index) => {
						const position = start + index;
						const Icon = ICONS[position];
						return (
							<div className="col col--6" key={title}>
								<Card
									eyebrow={eyebrow}
									icon={<Icon />}
									title={title}
									description={description}
									link={links[position]}
								/>
							</div>
						);
					})}
				</div>
			))}
		</>
	);
}
