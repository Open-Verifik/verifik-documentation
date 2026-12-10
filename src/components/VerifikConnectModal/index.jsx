import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import {
	AlertTriangle,
	CheckCircle2,
	ExternalLink,
	Eye,
	EyeOff,
	KeyRound,
	LogOut,
	Mail,
	RefreshCw,
	ShieldCheck,
	Sparkles,
	X,
	Zap,
} from "lucide-react";
import { useVerifikAuth } from "@site/src/context/VerifikAuthContext";
import styles from "./styles.module.css";

const LOCALE_PREFIXES = [
	["/verifik-es/", "es"],
	["/verifik-fr/", "fr"],
	["/verifik-pt/", "pt"],
	["/verifik-ko/", "ko"],
	["/verifik-ja/", "ja"],
	["/verifik-zh/", "zh-CN"],
];

function detectLocale(pathname = "") {
	const p = String(pathname || "");
	for (const [prefix, locale] of LOCALE_PREFIXES) {
		if (p.startsWith(prefix)) return locale;
	}
	return "en";
}

function useSafePathname() {
	try {
		return useLocation()?.pathname || "/";
	} catch {
		return "/";
	}
}

const I18N = {
	en: {
		modalTitle: "Connect your Verifik account",
		modalSubtitle: "Run live API requests in Try It & Demos. Your JWT stays strictly in browser memory and clears when you close or reload this tab.",
		closeAria: "Close connect modal",
		tabSmartAgent: "ai.verifik.co",
		tabEmailOtp: "Email OTP",
		tabManual: "Paste JWT",
		smartAgentHeading: "Connect with your active Smart-Agent session",
		smartAgentDesc: "Opens a secure consent window on ai.verifik.co so you can authorize your existing session without copying tokens manually.",
		connectSmartAgentBtn: "Connect with ai.verifik.co",
		connectingBtn: "Waiting for authorization…",
		popupBlockedErr: "Pop-up was blocked by your browser. Allow pop-ups for docs.verifik.co or use Email OTP / Paste JWT below.",
		timeoutErr: "Connection window timed out. Please try again.",
		emailHeading: "Sign in with Verifik (Email OTP)",
		emailDesc: "Enter your registered Verifik account email to receive a one-time code.",
		emailLabel: "Account email",
		emailPlaceholder: "you@company.com",
		sendCodeBtn: "Send verification code",
		sendingCodeBtn: "Sending code…",
		otpSentPrefix: "Code sent to",
		otpLabel: "Verification code (OTP)",
		otpPlaceholder: "Enter 6-digit code",
		confirmOtpBtn: "Verify & Connect",
		verifyingOtpBtn: "Verifying…",
		resendBtn: "Resend code",
		changeEmailBtn: "Use different email",
		manualHeading: "Paste a Bearer JWT token",
		manualDesc: "Paste any active Verifik JWT token. It is kept strictly in React memory for this tab session.",
		tokenLabel: "VERIFIK_TOKEN (Bearer JWT)",
		tokenPlaceholder: "eyJhbGciOiJIUzI1NiIs...",
		saveTokenBtn: "Use token in memory",
		getApiKeyLink: "Manage API keys in Smart-Agent",
		showTokenAria: "Show token",
		hideTokenAria: "Hide token",
		connectedVia: "Connected via",
		sourceSmartAgent: "ai.verifik.co",
		sourceEmailOtp: "Email OTP",
		sourceManual: "JWT",
		inMemoryNote: "In-memory only",
		liveWarning: "In-memory only · Live calls to api.verifik.co may consume credits",
		disconnectBtn: "Disconnect",
		switchBtn: "Switch",
		barConnectBtn: "Connect ai.verifik.co",
		barSignInBtn: "Sign in",
		barPastePlaceholder: "Or paste VERIFIK_TOKEN (Bearer JWT)…",
		applyTokenBtn: "Use",
		genericNetworkError: "Could not reach api.verifik.co. Check your connection or try Connect with ai.verifik.co.",
		missingTokenResponse: "Verification succeeded, but no access token was returned.",
	},
	es: {
		modalTitle: "Conecta tu cuenta de Verifik",
		modalSubtitle: "Ejecuta llamadas reales en Probar y Demos. Tu JWT se guarda solo en memoria del navegador y se borra al cerrar o recargar la pestaña.",
		closeAria: "Cerrar ventana de conexión",
		tabSmartAgent: "ai.verifik.co",
		tabEmailOtp: "OTP por correo",
		tabManual: "Pegar JWT",
		smartAgentHeading: "Conectar con tu sesión activa de Smart-Agent",
		smartAgentDesc: "Abre una ventana segura de consentimiento en ai.verifik.co para autorizar tu sesión actual sin copiar tokens manualmente.",
		connectSmartAgentBtn: "Conectar con ai.verifik.co",
		connectingBtn: "Esperando autorización…",
		popupBlockedErr: "El navegador bloqueó la ventana emergente. Permite ventanas emergentes o usa OTP por correo / Pegar JWT.",
		timeoutErr: "Se agotó el tiempo de espera. Inténtalo de nuevo.",
		emailHeading: "Iniciar sesión con Verifik (OTP por correo)",
		emailDesc: "Ingresa el correo registrado de tu cuenta Verifik para recibir un código de un solo uso.",
		emailLabel: "Correo de la cuenta",
		emailPlaceholder: "tu@empresa.com",
		sendCodeBtn: "Enviar código",
		sendingCodeBtn: "Enviando código…",
		otpSentPrefix: "Código enviado a",
		otpLabel: "Código de verificación (OTP)",
		otpPlaceholder: "Ingresa el código",
		confirmOtpBtn: "Verificar y conectar",
		verifyingOtpBtn: "Verificando…",
		resendBtn: "Reenviar código",
		changeEmailBtn: "Cambiar correo",
		manualHeading: "Pegar un token JWT Bearer",
		manualDesc: "Pega cualquier JWT activo de Verifik. Se mantiene únicamente en memoria durante esta sesión.",
		tokenLabel: "VERIFIK_TOKEN (Bearer JWT)",
		tokenPlaceholder: "eyJhbGciOiJIUzI1NiIs...",
		saveTokenBtn: "Usar token en memoria",
		getApiKeyLink: "Gestionar claves API en Smart-Agent",
		showTokenAria: "Mostrar token",
		hideTokenAria: "Ocultar token",
		connectedVia: "Conectado vía",
		sourceSmartAgent: "ai.verifik.co",
		sourceEmailOtp: "OTP correo",
		sourceManual: "JWT",
		inMemoryNote: "Solo en memoria",
		liveWarning: "Solo en memoria · Las llamadas en vivo a api.verifik.co pueden consumir créditos",
		disconnectBtn: "Desconectar",
		switchBtn: "Cambiar",
		barConnectBtn: "Conectar ai.verifik.co",
		barSignInBtn: "Iniciar sesión",
		barPastePlaceholder: "O pega VERIFIK_TOKEN (Bearer JWT)…",
		applyTokenBtn: "Usar",
		genericNetworkError: "No se pudo conectar con api.verifik.co. Verifica tu red o usa Conectar con ai.verifik.co.",
		missingTokenResponse: "La verificación se completó, pero no se devolvió ningún token.",
	},
	fr: {
		modalTitle: "Connectez votre compte Verifik",
		modalSubtitle: "Exécutez des requêtes réelles dans Essayer et Démos. Votre JWT reste uniquement en mémoire et est effacé à la fermeture de l'onglet.",
		closeAria: "Fermer la fenêtre de connexion",
		tabSmartAgent: "ai.verifik.co",
		tabEmailOtp: "OTP par e-mail",
		tabManual: "Coller JWT",
		smartAgentHeading: "Se connecter avec votre session Smart-Agent",
		smartAgentDesc: "Ouvre une fenêtre de consentement sécurisée sur ai.verifik.co pour partager votre session active sans copier de jeton.",
		connectSmartAgentBtn: "Connecter avec ai.verifik.co",
		connectingBtn: "En attente d'autorisation…",
		popupBlockedErr: "La fenêtre pop-up a été bloquée. Autorisez les pop-ups ou utilisez OTP par e-mail / Coller JWT.",
		timeoutErr: "Délai d'attente dépassé. Veuillez réessayer.",
		emailHeading: "Connexion Verifik (OTP par e-mail)",
		emailDesc: "Saisissez l'adresse e-mail de votre compte Verifik pour recevoir un code à usage unique.",
		emailLabel: "E-mail du compte",
		emailPlaceholder: "vous@entreprise.com",
		sendCodeBtn: "Envoyer le code",
		sendingCodeBtn: "Envoi du code…",
		otpSentPrefix: "Code envoyé à",
		otpLabel: "Code de vérification (OTP)",
		otpPlaceholder: "Saisissez le code",
		confirmOtpBtn: "Vérifier et connecter",
		verifyingOtpBtn: "Vérification…",
		resendBtn: "Renvoyer le code",
		changeEmailBtn: "Changer d'e-mail",
		manualHeading: "Coller un jeton Bearer JWT",
		manualDesc: "Collez un JWT Verifik actif. Il est conservé uniquement en mémoire pour cet onglet.",
		tokenLabel: "VERIFIK_TOKEN (Bearer JWT)",
		tokenPlaceholder: "eyJhbGciOiJIUzI1NiIs...",
		saveTokenBtn: "Utiliser le jeton en mémoire",
		getApiKeyLink: "Gérer les clés API dans Smart-Agent",
		showTokenAria: "Afficher le jeton",
		hideTokenAria: "Masquer le jeton",
		connectedVia: "Connecté via",
		sourceSmartAgent: "ai.verifik.co",
		sourceEmailOtp: "OTP e-mail",
		sourceManual: "JWT",
		inMemoryNote: "En mémoire uniquement",
		liveWarning: "En mémoire uniquement · Les appels en direct à api.verifik.co peuvent consommer des crédits",
		disconnectBtn: "Déconnecter",
		switchBtn: "Changer",
		barConnectBtn: "Connecter ai.verifik.co",
		barSignInBtn: "Se connecter",
		barPastePlaceholder: "Ou collez VERIFIK_TOKEN (Bearer JWT)…",
		applyTokenBtn: "Utiliser",
		genericNetworkError: "Impossible de joindre api.verifik.co. Vérifiez votre connexion ou utilisez ai.verifik.co.",
		missingTokenResponse: "Vérification réussie, mais aucun jeton d'accès n'a été retourné.",
	},
	pt: {
		modalTitle: "Conecte sua conta Verifik",
		modalSubtitle: "Execute chamadas reais em Testar e Demos. Seu JWT permanece apenas na memória do navegador e é apagado ao fechar ou recarregar a aba.",
		closeAria: "Fechar janela de conexão",
		tabSmartAgent: "ai.verifik.co",
		tabEmailOtp: "OTP por e-mail",
		tabManual: "Colar JWT",
		smartAgentHeading: "Conectar com sua sessão ativa do Smart-Agent",
		smartAgentDesc: "Abre uma janela segura de consentimento em ai.verifik.co para autorizar sua sessão atual sem copiar tokens manualmente.",
		connectSmartAgentBtn: "Conectar com ai.verifik.co",
		connectingBtn: "Aguardando autorização…",
		popupBlockedErr: "O pop-up foi bloqueado pelo navegador. Permita pop-ups ou use OTP por e-mail / Colar JWT.",
		timeoutErr: "Tempo limite excedido. Tente novamente.",
		emailHeading: "Entrar com Verifik (OTP por e-mail)",
		emailDesc: "Digite o e-mail registrado da sua conta Verifik para receber um código único.",
		emailLabel: "E-mail da conta",
		emailPlaceholder: "voce@empresa.com",
		sendCodeBtn: "Enviar código",
		sendingCodeBtn: "Enviando código…",
		otpSentPrefix: "Código enviado para",
		otpLabel: "Código de verificação (OTP)",
		otpPlaceholder: "Digite o código",
		confirmOtpBtn: "Verificar e conectar",
		verifyingOtpBtn: "Verificando…",
		resendBtn: "Reenviar código",
		changeEmailBtn: "Trocar e-mail",
		manualHeading: "Colar um token JWT Bearer",
		manualDesc: "Cole qualquer JWT ativo da Verifik. Ele fica estritamente na memória desta aba.",
		tokenLabel: "VERIFIK_TOKEN (Bearer JWT)",
		tokenPlaceholder: "eyJhbGciOiJIUzI1NiIs...",
		saveTokenBtn: "Usar token em memória",
		getApiKeyLink: "Gerenciar chaves API no Smart-Agent",
		showTokenAria: "Mostrar token",
		hideTokenAria: "Ocultar token",
		connectedVia: "Conectado via",
		sourceSmartAgent: "ai.verifik.co",
		sourceEmailOtp: "OTP e-mail",
		sourceManual: "JWT",
		inMemoryNote: "Apenas em memória",
		liveWarning: "Apenas em memória · Chamadas ao vivo para api.verifik.co podem consumir créditos",
		disconnectBtn: "Desconectar",
		switchBtn: "Trocar",
		barConnectBtn: "Conectar ai.verifik.co",
		barSignInBtn: "Entrar",
		barPastePlaceholder: "Ou cole VERIFIK_TOKEN (Bearer JWT)…",
		applyTokenBtn: "Usar",
		genericNetworkError: "Não foi possível acessar api.verifik.co. Verifique sua rede ou use ai.verifik.co.",
		missingTokenResponse: "Verificação concluída, mas nenhum token de acesso foi retornado.",
	},
	ko: {
		modalTitle: "Verifik 계정 연결",
		modalSubtitle: "테스트 및 데모에서 실제 API 요청을 실행하세요. JWT는 브라우저 메모리에만 저장되며 탭을 닫거나 새로고침하면 삭제됩니다.",
		closeAria: "연결 모달 닫기",
		tabSmartAgent: "ai.verifik.co",
		tabEmailOtp: "이메일 OTP",
		tabManual: "JWT 붙여넣기",
		smartAgentHeading: "활성 Smart-Agent 세션으로 연결",
		smartAgentDesc: "ai.verifik.co에서 안전한 동의 창을 열어 토큰을 복사하지 않고 기존 세션을 연결합니다.",
		connectSmartAgentBtn: "ai.verifik.co로 연결",
		connectingBtn: "승인 대기 중…",
		popupBlockedErr: "브라우저에서 팝업이 차단되었습니다. 팝업을 허용하거나 이메일 OTP / JWT 붙여넣기를 사용하세요.",
		timeoutErr: "연결 시간이 초과되었습니다. 다시 시도해 주세요.",
		emailHeading: "Verifik 로그인 (이메일 OTP)",
		emailDesc: "일회용 인증 코드를 받을 Verifik 계정 이메일을 입력하세요.",
		emailLabel: "계정 이메일",
		emailPlaceholder: "you@company.com",
		sendCodeBtn: "인증 코드 전송",
		sendingCodeBtn: "전송 중…",
		otpSentPrefix: "코드 전송됨:",
		otpLabel: "인증 코드 (OTP)",
		otpPlaceholder: "인증 코드 입력",
		confirmOtpBtn: "확인 및 연결",
		verifyingOtpBtn: "확인 중…",
		resendBtn: "코드 재전송",
		changeEmailBtn: "다른 이메일 사용",
		manualHeading: "Bearer JWT 토큰 붙여넣기",
		manualDesc: "활성 Verifik JWT 토큰을 붙여넣으세요. 현재 탭의 메모리에만 보관됩니다.",
		tokenLabel: "VERIFIK_TOKEN (Bearer JWT)",
		tokenPlaceholder: "eyJhbGciOiJIUzI1NiIs...",
		saveTokenBtn: "메모리에서 토큰 사용",
		getApiKeyLink: "Smart-Agent에서 API 키 관리",
		showTokenAria: "토큰 표시",
		hideTokenAria: "토큰 숨기기",
		connectedVia: "연결됨:",
		sourceSmartAgent: "ai.verifik.co",
		sourceEmailOtp: "이메일 OTP",
		sourceManual: "JWT",
		inMemoryNote: "메모리에만 유지",
		liveWarning: "메모리에만 유지 · api.verifik.co 실제 호출 시 크레딧이 차감될 수 있습니다",
		disconnectBtn: "연결 해제",
		switchBtn: "변경",
		barConnectBtn: "ai.verifik.co 연결",
		barSignInBtn: "로그인",
		barPastePlaceholder: "또는 VERIFIK_TOKEN (Bearer JWT) 붙여넣기…",
		applyTokenBtn: "적용",
		genericNetworkError: "api.verifik.co에 연결할 수 없습니다. 네트워크를 확인하거나 ai.verifik.co로 연결하세요.",
		missingTokenResponse: "인증에 성공했지만 액세스 토큰이 반환되지 않았습니다.",
	},
	ja: {
		modalTitle: "Verifik アカウントを接続",
		modalSubtitle: "「試す」やデモで実際の API リクエストを実行できます。JWT はブラウザのメモリ内のみに保持され、タブを閉じると消去されます。",
		closeAria: "接続モーダルを閉じる",
		tabSmartAgent: "ai.verifik.co",
		tabEmailOtp: "メール OTP",
		tabManual: "JWT を貼り付け",
		smartAgentHeading: "アクティブな Smart-Agent セッションで接続",
		smartAgentDesc: "ai.verifik.co の安全な同意ウィンドウを開き、トークンを手動コピーせずに現在のセッションを認証します。",
		connectSmartAgentBtn: "ai.verifik.co で接続",
		connectingBtn: "承認を待機中…",
		popupBlockedErr: "ポップアップがブロックされました。ポップアップを許可するか、メール OTP / JWT 貼り付けをご利用ください。",
		timeoutErr: "接続がタイムアウトしました。もう一度お試しください。",
		emailHeading: "Verifik にサインイン（メール OTP）",
		emailDesc: "ワンタイムコードを受け取る登録済み Verifik メールアドレスを入力してください。",
		emailLabel: "アカウントメール",
		emailPlaceholder: "you@company.com",
		sendCodeBtn: "確認コードを送信",
		sendingCodeBtn: "送信中…",
		otpSentPrefix: "送信先:",
		otpLabel: "確認コード (OTP)",
		otpPlaceholder: "コードを入力",
		confirmOtpBtn: "確認して接続",
		verifyingOtpBtn: "確認中…",
		resendBtn: "コードを再送信",
		changeEmailBtn: "別のメールを使用",
		manualHeading: "Bearer JWT トークンを貼り付け",
		manualDesc: "有効な Verifik JWT トークンを貼り付けてください。このタブのメモリ内のみに保持されます。",
		tokenLabel: "VERIFIK_TOKEN (Bearer JWT)",
		tokenPlaceholder: "eyJhbGciOiJIUzI1NiIs...",
		saveTokenBtn: "メモリ内でトークンを使用",
		getApiKeyLink: "Smart-Agent で API キーを管理",
		showTokenAria: "トークンを表示",
		hideTokenAria: "トークンを隠す",
		connectedVia: "接続中:",
		sourceSmartAgent: "ai.verifik.co",
		sourceEmailOtp: "メール OTP",
		sourceManual: "JWT",
		inMemoryNote: "メモリ内のみ",
		liveWarning: "メモリ内のみ保持 · api.verifik.co への実呼び出しはクレジットを消費する場合があります",
		disconnectBtn: "切断",
		switchBtn: "変更",
		barConnectBtn: "ai.verifik.co 接続",
		barSignInBtn: "サインイン",
		barPastePlaceholder: "または VERIFIK_TOKEN (Bearer JWT) を貼り付け…",
		applyTokenBtn: "適用",
		genericNetworkError: "api.verifik.co に接続できませんでした。ネットワークを確認するか ai.verifik.co で接続してください。",
		missingTokenResponse: "確認は成功しましたが、アクセストークンが返されませんでした。",
	},
	"zh-CN": {
		modalTitle: "连接您的 Verifik 账户",
		modalSubtitle: "在“在线测试”与演示中发起真实 API 调用。您的 JWT 仅保存在浏览器内存中，关闭或刷新标签页即清除。",
		closeAria: "关闭连接窗口",
		tabSmartAgent: "ai.verifik.co",
		tabEmailOtp: "邮箱验证码",
		tabManual: "粘贴 JWT",
		smartAgentHeading: "使用当前 Smart-Agent 会话连接",
		smartAgentDesc: "在 ai.verifik.co 打开安全授权窗口，无需手动复制令牌即可共享您的活跃会话。",
		connectSmartAgentBtn: "通过 ai.verifik.co 连接",
		connectingBtn: "等待授权中…",
		popupBlockedErr: "弹窗被浏览器拦截。请允许弹窗，或改用下方的邮箱验证码 / 粘贴 JWT。",
		timeoutErr: "连接授权超时，请重试。",
		emailHeading: "使用 Verifik 登录（邮箱 OTP）",
		emailDesc: "输入您注册的 Verifik 账户邮箱以接收一次性验证码。",
		emailLabel: "账户邮箱",
		emailPlaceholder: "you@company.com",
		sendCodeBtn: "发送验证码",
		sendingCodeBtn: "发送中…",
		otpSentPrefix: "验证码已发送至",
		otpLabel: "验证码 (OTP)",
		otpPlaceholder: "输入验证码",
		confirmOtpBtn: "验证并连接",
		verifyingOtpBtn: "验证中…",
		resendBtn: "重新发送",
		changeEmailBtn: "更换邮箱",
		manualHeading: "粘贴 Bearer JWT 令牌",
		manualDesc: "粘贴任意有效的 Verifik JWT 令牌，仅保存在当前标签页内存中。",
		tokenLabel: "VERIFIK_TOKEN (Bearer JWT)",
		tokenPlaceholder: "eyJhbGciOiJIUzI1NiIs...",
		saveTokenBtn: "在内存中使用令牌",
		getApiKeyLink: "在 Smart-Agent 管理 API 密钥",
		showTokenAria: "显示令牌",
		hideTokenAria: "隐藏令牌",
		connectedVia: "已连接：",
		sourceSmartAgent: "ai.verifik.co",
		sourceEmailOtp: "邮箱 OTP",
		sourceManual: "JWT",
		inMemoryNote: "仅保存在内存中",
		liveWarning: "仅保存在内存中 · 向 api.verifik.co 发送实时请求可能会消耗积分",
		disconnectBtn: "断开连接",
		switchBtn: "切换",
		barConnectBtn: "连接 ai.verifik.co",
		barSignInBtn: "登录",
		barPastePlaceholder: "或直接粘贴 VERIFIK_TOKEN (Bearer JWT)…",
		applyTokenBtn: "使用",
		genericNetworkError: "无法连接 api.verifik.co，请检查网络或使用 ai.verifik.co 连接。",
		missingTokenResponse: "验证成功，但未返回访问令牌。",
	},
};

function getStrings(locale) {
	return I18N[locale] || I18N.en;
}

function formatSourceLabel(authSource, t) {
	if (authSource === "smart-agent") return t.sourceSmartAgent;
	if (authSource === "email-otp") return t.sourceEmailOtp;
	return t.sourceManual;
}

/**
 * Reusable inline auth bar for `TryItPlayground`, `DocumentLivenessSimulator`,
 * and `LiveDemosRunner`.
 */
export function VerifikAuthBar({ compact = false, className = "" }) {
	const pathname = useSafePathname();
	const locale = useMemo(() => detectLocale(pathname), [pathname]);
	const t = useMemo(() => getStrings(locale), [locale]);

	const {
		email,
		authSource,
		isConnected,
		isConnecting,
		connectError,
		setManualToken,
		connectWithSmartAgent,
		disconnect,
		openConnectModal,
	} = useVerifikAuth();

	const [showToken, setShowToken] = useState(false);
	const [draftToken, setDraftToken] = useState("");

	const handleDisconnect = useCallback(() => {
		setDraftToken("");
		disconnect();
	}, [disconnect]);

	const handleInlineApply = useCallback(
		(e) => {
			e?.preventDefault?.();
			const trimmed = draftToken.trim();
			if (!trimmed) return;
			setManualToken(trimmed);
			setDraftToken("");
		},
		[draftToken, setManualToken],
	);

	const resolvedError =
		connectError === "popup-blocked"
			? t.popupBlockedErr
			: connectError === "timeout"
				? t.timeoutErr
				: connectError;

	if (isConnected) {
		return (
			<div className={`${styles.authBar} ${styles.authBarConnected} ${compact ? styles.authBarCompact : ""} ${className}`}>
				<div className={styles.connectedInfo}>
					<CheckCircle2 size={15} className={styles.connectedIcon} aria-hidden="true" />
					<span className={styles.connectedText}>
						<strong>
							{t.connectedVia} {formatSourceLabel(authSource, t)}
						</strong>
						{email ? <span className={styles.connectedEmail}> ({email})</span> : null}
						<span className={styles.connectedMeta}> · {t.inMemoryNote}</span>
					</span>
				</div>
				<div className={styles.connectedActions}>
					<button
						type="button"
						className={styles.secondaryBtn}
						onClick={() => openConnectModal("smart-agent")}
					>
						{t.switchBtn}
					</button>
					<button
						type="button"
						className={styles.disconnectBtn}
						onClick={handleDisconnect}
					>
						<LogOut size={13} aria-hidden="true" />
						<span>{t.disconnectBtn}</span>
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className={`${styles.authBar} ${compact ? styles.authBarCompact : ""} ${className}`}>
			<div className={styles.authBarRow}>
				<div className={styles.authBarButtons}>
					<button
						type="button"
						className={styles.primaryConnectBtn}
						onClick={connectWithSmartAgent}
						disabled={isConnecting}
					>
						<Sparkles size={14} aria-hidden="true" />
						<span>{isConnecting ? t.connectingBtn : t.barConnectBtn}</span>
					</button>
					<button
						type="button"
						className={styles.secondaryBtn}
						onClick={() => openConnectModal("email-otp")}
					>
						<Mail size={13} aria-hidden="true" />
						<span>{t.barSignInBtn}</span>
					</button>
				</div>

				<form className={styles.inlineTokenWrap} onSubmit={handleInlineApply} autoComplete="off">
					<input
						type="text"
						name="verifik-bearer-jwt-inline"
						className={`${styles.inlineTokenInput} ${!showToken && draftToken ? styles.maskedTokenInput : ""}`}
						value={draftToken}
						onChange={(e) => setDraftToken(e.target.value)}
						placeholder={t.barPastePlaceholder}
						autoComplete="off"
						autoCorrect="off"
						autoCapitalize="off"
						spellCheck={false}
						data-1p-ignore="true"
						data-lpignore="true"
						data-bwignore="true"
						data-form-type="other"
						aria-label={t.tokenLabel}
					/>
					{draftToken.trim() ? (
						<button type="submit" className={styles.applyTokenBtn}>
							{t.applyTokenBtn}
						</button>
					) : null}
					<button
						type="button"
						className={styles.iconBtn}
						onClick={() => setShowToken((prev) => !prev)}
						aria-label={showToken ? t.hideTokenAria : t.showTokenAria}
					>
						{showToken ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
					</button>
					<a
						href="https://ai.verifik.co/settings/api-key"
						target="_blank"
						rel="noopener noreferrer"
						className={styles.iconBtn}
						title={t.getApiKeyLink}
						aria-label={t.getApiKeyLink}
					>
						<KeyRound size={14} aria-hidden="true" />
					</a>
				</form>
			</div>

			{resolvedError ? (
				<div className={styles.barError} role="alert">
					<AlertTriangle size={13} aria-hidden="true" />
					<span>{resolvedError}</span>
				</div>
			) : null}

			<div className={styles.barNotice}>
				<Zap size={13} aria-hidden="true" />
				<span>{t.liveWarning}</span>
			</div>
		</div>
	);
}

/**
 * Global connect modal mounted once via `src/theme/Root.js`.
 */
export default function VerifikConnectModal() {
	const pathname = useSafePathname();
	const locale = useMemo(() => detectLocale(pathname), [pathname]);
	const t = useMemo(() => getStrings(locale), [locale]);

	const {
		token,
		email: connectedEmail,
		authSource,
		isConnected,
		isConnecting,
		connectError,
		isConnectModalOpen,
		connectModalTab,
		setConnectModalTab,
		setManualToken,
		setEmailOtpSession,
		connectWithSmartAgent,
		disconnect,
		closeConnectModal,
		clearConnectError,
	} = useVerifikAuth();

	const dialogRef = useRef(null);

	// Email OTP local state
	const [emailInput, setEmailInput] = useState("");
	const [otpInput, setOtpInput] = useState("");
	const [otpStep, setOtpStep] = useState("email"); // 'email' | 'code'
	const [otpLoading, setOtpLoading] = useState(false);
	const [otpError, setOtpError] = useState(null);

	// Manual paste local state
	const [manualInput, setManualInput] = useState("");
	const [showManual, setShowManual] = useState(false);

	useEffect(() => {
		if (isConnectModalOpen) {
			setManualInput(token || "");
			setOtpError(null);
		}
	}, [isConnectModalOpen, token]);

	useEffect(() => {
		const el = dialogRef.current;
		if (!el) return;
		if (isConnectModalOpen && !el.open) {
			try {
				el.showModal();
			} catch {
				// Ignore fallback if showModal unavailable
			}
		} else if (!isConnectModalOpen && el.open) {
			el.close();
		}
	}, [isConnectModalOpen]);

	const handleSendOtp = useCallback(
		async (e) => {
			e?.preventDefault?.();
			const cleanEmail = emailInput.trim();
			if (!cleanEmail) return;
			setOtpLoading(true);
			setOtpError(null);
			try {
				const res = await fetch(
					`https://api.verifik.co/v2/projects/email-login?email=${encodeURIComponent(cleanEmail)}`,
					{
						method: "POST",
						headers: { Accept: "application/json" },
					},
				);
				const data = await res.json().catch(() => ({}));
				if (!res.ok) {
					setOtpError(data?.message || data?.error || `HTTP ${res.status}`);
					return;
				}
				setOtpStep("code");
			} catch (err) {
				setOtpError(err?.message || t.genericNetworkError);
			} finally {
				setOtpLoading(false);
			}
		},
		[emailInput, t.genericNetworkError],
	);

	const handleConfirmOtp = useCallback(
		async (e) => {
			e?.preventDefault?.();
			const cleanEmail = emailInput.trim();
			const cleanOtp = otpInput.trim();
			if (!cleanEmail || !cleanOtp) return;
			setOtpLoading(true);
			setOtpError(null);
			try {
				const res = await fetch("https://api.verifik.co/v2/projects/email-login/confirm", {
					method: "POST",
					headers: {
						Accept: "application/json",
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ email: cleanEmail, otp: cleanOtp }),
				});
				const payload = await res.json().catch(() => ({}));
				if (!res.ok) {
					setOtpError(payload?.message || payload?.error || `HTTP ${res.status}`);
					return;
				}
				const accessToken =
					payload?.data?.accessToken ||
					payload?.accessToken ||
					payload?.data?.token ||
					payload?.token;
				if (!accessToken) {
					setOtpError(t.missingTokenResponse);
					return;
				}
				setEmailOtpSession(accessToken, cleanEmail);
				setOtpInput("");
				setOtpStep("email");
			} catch (err) {
				setOtpError(err?.message || t.genericNetworkError);
			} finally {
				setOtpLoading(false);
			}
		},
		[emailInput, otpInput, setEmailOtpSession, t.genericNetworkError, t.missingTokenResponse],
	);

	const handleManualSave = useCallback(
		(e) => {
			e?.preventDefault?.();
			setManualToken(manualInput);
			if (manualInput.trim()) {
				closeConnectModal();
			}
		},
		[manualInput, setManualToken, closeConnectModal],
	);

	if (!isConnectModalOpen) return null;

	const resolvedConnectError =
		connectError === "popup-blocked"
			? t.popupBlockedErr
			: connectError === "timeout"
				? t.timeoutErr
				: connectError;

	return (
		<dialog
			ref={dialogRef}
			className={styles.dialog}
			aria-label={t.modalTitle}
			onCancel={(e) => {
				e.preventDefault();
				closeConnectModal();
			}}
			onClick={(e) => {
				if (e.target === dialogRef.current) closeConnectModal();
			}}
		>
			<div className={styles.modalShell}>
				<div className={styles.modalHeader}>
					<div className={styles.modalHeaderBrand}>
						<span className={styles.brandMark} aria-hidden="true">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
								<path d="M4 6l8 14L20 6" />
							</svg>
						</span>
						<div>
							<h2 className={styles.modalTitle}>{t.modalTitle}</h2>
							<p className={styles.modalSubtitle}>{t.modalSubtitle}</p>
						</div>
					</div>
					<button
						type="button"
						className={styles.closeBtn}
						onClick={closeConnectModal}
						aria-label={t.closeAria}
					>
						<X size={16} aria-hidden="true" />
					</button>
				</div>

				{isConnected ? (
					<div className={styles.modalConnectedBanner}>
						<div className={styles.connectedInfo}>
							<CheckCircle2 size={15} className={styles.connectedIcon} aria-hidden="true" />
							<span>
								<strong>
									{t.connectedVia} {formatSourceLabel(authSource, t)}
								</strong>
								{connectedEmail ? ` (${connectedEmail})` : ""} · {t.inMemoryNote}
							</span>
						</div>
						<button type="button" className={styles.disconnectBtn} onClick={disconnect}>
							<LogOut size={13} aria-hidden="true" />
							<span>{t.disconnectBtn}</span>
						</button>
					</div>
				) : null}

				<div className={styles.tabRow} role="tablist" aria-label="Authentication method">
					<button
						type="button"
						role="tab"
						aria-selected={connectModalTab === "smart-agent"}
						className={`${styles.tabBtn} ${connectModalTab === "smart-agent" ? styles.tabBtnActive : ""}`}
						onClick={() => {
							clearConnectError();
							setConnectModalTab("smart-agent");
						}}
					>
						<Sparkles size={14} aria-hidden="true" />
						<span>{t.tabSmartAgent}</span>
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={connectModalTab === "email-otp"}
						className={`${styles.tabBtn} ${connectModalTab === "email-otp" ? styles.tabBtnActive : ""}`}
						onClick={() => {
							setOtpError(null);
							setConnectModalTab("email-otp");
						}}
					>
						<Mail size={14} aria-hidden="true" />
						<span>{t.tabEmailOtp}</span>
					</button>
					<button
						type="button"
						role="tab"
						aria-selected={connectModalTab === "manual"}
						className={`${styles.tabBtn} ${connectModalTab === "manual" ? styles.tabBtnActive : ""}`}
						onClick={() => setConnectModalTab("manual")}
					>
						<KeyRound size={14} aria-hidden="true" />
						<span>{t.tabManual}</span>
					</button>
				</div>

				<div className={styles.modalBody}>
					{connectModalTab === "smart-agent" ? (
						<div className={styles.panel}>
							<h3 className={styles.panelHeading}>{t.smartAgentHeading}</h3>
							<p className={styles.panelDesc}>{t.smartAgentDesc}</p>
							<button
								type="button"
								className={styles.primaryFullBtn}
								onClick={connectWithSmartAgent}
								disabled={isConnecting}
							>
								<Sparkles size={15} aria-hidden="true" />
								<span>{isConnecting ? t.connectingBtn : t.connectSmartAgentBtn}</span>
							</button>
							{resolvedConnectError ? (
								<div className={styles.errorBox} role="alert">
									<AlertTriangle size={14} aria-hidden="true" />
									<span>{resolvedConnectError}</span>
								</div>
							) : null}
						</div>
					) : null}

					{connectModalTab === "email-otp" ? (
						<div className={styles.panel}>
							<h3 className={styles.panelHeading}>{t.emailHeading}</h3>
							<p className={styles.panelDesc}>{t.emailDesc}</p>

							{otpStep === "email" ? (
								<form className={styles.form} onSubmit={handleSendOtp}>
									<label className={styles.fieldLabel} htmlFor="verifik-otp-email">
										{t.emailLabel}
									</label>
									<input
										id="verifik-otp-email"
										type="email"
										required
										className={styles.input}
										value={emailInput}
										onChange={(e) => setEmailInput(e.target.value)}
										placeholder={t.emailPlaceholder}
										autoComplete="email"
									/>
									<button
										type="submit"
										className={styles.primaryFullBtn}
										disabled={otpLoading || !emailInput.trim()}
									>
										<Mail size={14} aria-hidden="true" />
										<span>{otpLoading ? t.sendingCodeBtn : t.sendCodeBtn}</span>
									</button>
								</form>
							) : (
								<form className={styles.form} onSubmit={handleConfirmOtp}>
									<div className={styles.otpInfoBanner}>
										<ShieldCheck size={14} aria-hidden="true" />
										<span>
											{t.otpSentPrefix} <strong>{emailInput.trim()}</strong>
										</span>
									</div>
									<label className={styles.fieldLabel} htmlFor="verifik-otp-code">
										{t.otpLabel}
									</label>
									<input
										id="verifik-otp-code"
										type="text"
										inputMode="numeric"
										required
										className={styles.input}
										value={otpInput}
										onChange={(e) => setOtpInput(e.target.value)}
										placeholder={t.otpPlaceholder}
										autoComplete="one-time-code"
									/>
									<button
										type="submit"
										className={styles.primaryFullBtn}
										disabled={otpLoading || !otpInput.trim()}
									>
										<CheckCircle2 size={14} aria-hidden="true" />
										<span>{otpLoading ? t.verifyingOtpBtn : t.confirmOtpBtn}</span>
									</button>
									<div className={styles.otpFooterActions}>
										<button
											type="button"
											className={styles.linkBtn}
											onClick={handleSendOtp}
											disabled={otpLoading}
										>
											<RefreshCw size={12} aria-hidden="true" />
											<span>{t.resendBtn}</span>
										</button>
										<button
											type="button"
											className={styles.linkBtn}
											onClick={() => {
												setOtpStep("email");
												setOtpError(null);
											}}
										>
											{t.changeEmailBtn}
										</button>
									</div>
								</form>
							)}

							{otpError ? (
								<div className={styles.errorBox} role="alert">
									<AlertTriangle size={14} aria-hidden="true" />
									<span>{otpError}</span>
								</div>
							) : null}
						</div>
					) : null}

					{connectModalTab === "manual" ? (
						<div className={styles.panel}>
							<h3 className={styles.panelHeading}>{t.manualHeading}</h3>
							<p className={styles.panelDesc}>{t.manualDesc}</p>
							<form className={styles.form} onSubmit={handleManualSave}>
								<label className={styles.fieldLabel} htmlFor="verifik-manual-jwt">
									{t.tokenLabel}
								</label>
								<div className={styles.inputWithIcon}>
									<input
										id="verifik-manual-jwt"
										type="text"
										name="verifik-bearer-jwt-modal"
										className={`${styles.input} ${!showManual && manualInput ? styles.maskedTokenInput : ""}`}
										value={manualInput}
										onChange={(e) => setManualInput(e.target.value)}
										placeholder={t.tokenPlaceholder}
										autoComplete="off"
										autoCorrect="off"
										autoCapitalize="off"
										spellCheck={false}
										data-1p-ignore="true"
										data-lpignore="true"
										data-bwignore="true"
										data-form-type="other"
									/>
									<button
										type="button"
										className={styles.iconBtn}
										onClick={() => setShowManual((prev) => !prev)}
										aria-label={showManual ? t.hideTokenAria : t.showTokenAria}
									>
										{showManual ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
									</button>
								</div>
								<button
									type="submit"
									className={styles.primaryFullBtn}
									disabled={!manualInput.trim()}
								>
									<KeyRound size={14} aria-hidden="true" />
									<span>{t.saveTokenBtn}</span>
								</button>
							</form>
							<a
								href="https://ai.verifik.co/settings/api-key"
								target="_blank"
								rel="noopener noreferrer"
								className={styles.externalLink}
							>
								<span>{t.getApiKeyLink}</span>
								<ExternalLink size={12} aria-hidden="true" />
							</a>
						</div>
					) : null}
				</div>

				<div className={styles.modalFooter}>
					<Zap size={13} aria-hidden="true" />
					<span>{t.liveWarning}</span>
				</div>
			</div>
		</dialog>
	);
}
