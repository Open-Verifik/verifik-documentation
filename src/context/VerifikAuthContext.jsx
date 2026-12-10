import React, {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";

const DEFAULT_SMART_AGENT_ORIGIN = "https://ai.verifik.co";
const LOCALHOST_HOSTNAMES = new Set(["localhost", "127.0.0.1"]);

function generateCryptoNonce() {
	if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
		const bytes = new Uint8Array(24);
		window.crypto.getRandomValues(bytes);
		return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
	}
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Resolves the trusted Smart-Agent origin.
 * In production this is always strictly `https://ai.verifik.co`.
 * Only when running on local dev (`localhost` / `127.0.0.1`), an explicit
 * `?smartAgentOrigin=http://localhost:...` query param or
 * `window.__VERIFIK_SMART_AGENT_ORIGIN__` may override it for local testing.
 */
function resolveSmartAgentOrigin() {
	if (typeof window === "undefined") return DEFAULT_SMART_AGENT_ORIGIN;

	const isLocalDev = LOCALHOST_HOSTNAMES.has(window.location.hostname);
	if (isLocalDev) {
		try {
			const params = new URLSearchParams(window.location.search);
			const candidate =
				params.get("smartAgentOrigin") ||
				(typeof window.__VERIFIK_SMART_AGENT_ORIGIN__ === "string"
					? window.__VERIFIK_SMART_AGENT_ORIGIN__
					: "");
			if (candidate) {
				const parsed = new URL(candidate);
				if (
					(parsed.protocol === "http:" || parsed.protocol === "https:") &&
					(parsed.origin === DEFAULT_SMART_AGENT_ORIGIN ||
						LOCALHOST_HOSTNAMES.has(parsed.hostname))
				) {
					return parsed.origin;
				}
			}
		} catch {
			// Ignore malformed dev override and fall back to production origin
		}
	}

	return DEFAULT_SMART_AGENT_ORIGIN;
}

const DEFAULT_CONTEXT = {
	token: "",
	email: null,
	authSource: null,
	isConnected: false,
	isConnecting: false,
	connectError: null,
	isConnectModalOpen: false,
	connectModalTab: "smart-agent",
	setConnectModalTab: () => {},
	setManualToken: () => {},
	setEmailOtpSession: () => {},
	connectWithSmartAgent: () => {},
	disconnect: () => {},
	openConnectModal: () => {},
	closeConnectModal: () => {},
	clearConnectError: () => {},
};

const VerifikAuthContext = createContext(DEFAULT_CONTEXT);

export function useVerifikAuth() {
	return useContext(VerifikAuthContext);
}

/**
 * In-memory-only Verifik session context shared across `TryItPlayground`,
 * `DocumentLivenessSimulator`, and `LiveDemosRunner`.
 *
 * Security invariant: JWT tokens are stored strictly in React state (memory)
 * and are NEVER written to `localStorage`, `sessionStorage`, or cookies.
 */
export function VerifikAuthProvider({ children }) {
	const [token, setToken] = useState("");
	const [email, setEmail] = useState(null);
	const [authSource, setAuthSource] = useState(null); // 'smart-agent' | 'email-otp' | 'manual' | null
	const [isConnecting, setIsConnecting] = useState(false);
	const [connectError, setConnectError] = useState(null);
	const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
	const [connectModalTab, setConnectModalTab] = useState("smart-agent");

	const pendingHandoffRef = useRef(null);

	const cleanupPendingHandoff = useCallback(() => {
		const pending = pendingHandoffRef.current;
		if (!pending) return;
		if (pending.listener && typeof window !== "undefined") {
			window.removeEventListener("message", pending.listener);
		}
		if (pending.pollTimer && typeof window !== "undefined") {
			window.clearInterval(pending.pollTimer);
		}
		if (pending.timeoutTimer && typeof window !== "undefined") {
			window.clearTimeout(pending.timeoutTimer);
		}
		pendingHandoffRef.current = null;
	}, []);

	useEffect(() => {
		return () => {
			cleanupPendingHandoff();
		};
	}, [cleanupPendingHandoff]);

	const setManualToken = useCallback(
		(rawToken, userEmail = null) => {
			cleanupPendingHandoff();
			setIsConnecting(false);
			setConnectError(null);
			const trimmed = typeof rawToken === "string" ? rawToken.trim() : "";
			if (!trimmed) {
				setToken("");
				setEmail(null);
				setAuthSource(null);
				return;
			}
			setToken(trimmed);
			setEmail(userEmail || null);
			setAuthSource("manual");
		},
		[cleanupPendingHandoff],
	);

	const setEmailOtpSession = useCallback(
		(rawToken, userEmail = null) => {
			cleanupPendingHandoff();
			setIsConnecting(false);
			setConnectError(null);
			const trimmed = typeof rawToken === "string" ? rawToken.trim() : "";
			if (!trimmed) return;
			setToken(trimmed);
			setEmail(userEmail || null);
			setAuthSource("email-otp");
			setIsConnectModalOpen(false);
		},
		[cleanupPendingHandoff],
	);

	const disconnect = useCallback(() => {
		cleanupPendingHandoff();
		setToken("");
		setEmail(null);
		setAuthSource(null);
		setIsConnecting(false);
		setConnectError(null);
	}, [cleanupPendingHandoff]);

	const clearConnectError = useCallback(() => {
		setConnectError(null);
	}, []);

	const openConnectModal = useCallback((initialTab = "smart-agent") => {
		setConnectError(null);
		if (
			initialTab === "smart-agent" ||
			initialTab === "email-otp" ||
			initialTab === "manual"
		) {
			setConnectModalTab(initialTab);
		}
		setIsConnectModalOpen(true);
	}, []);

	const closeConnectModal = useCallback(() => {
		setIsConnectModalOpen(false);
	}, []);

	const connectWithSmartAgent = useCallback(() => {
		if (typeof window === "undefined") return;

		cleanupPendingHandoff();
		setConnectError(null);

		const smartAgentOrigin = resolveSmartAgentOrigin();
		const nonce = generateCryptoNonce();
		const connectUrl = `${smartAgentOrigin}/auth/docs-connect?origin=${encodeURIComponent(
			window.location.origin,
		)}&state=${encodeURIComponent(nonce)}`;

		const width = 520;
		const height = 660;
		const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2));
		const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2));

		const popup = window.open(
			connectUrl,
			"verifik-docs-connect",
			`popup=yes,width=${width},height=${height},left=${left},top=${top}`,
		);

		if (!popup) {
			setIsConnecting(false);
			setConnectError("popup-blocked");
			return;
		}

		setIsConnecting(true);

		const onMessage = (event) => {
			if (event.origin !== smartAgentOrigin) return;
			if (event.source && event.source !== popup) return;
			const payload = event.data;
			if (!payload || typeof payload !== "object") return;
			if (payload.type !== "VERIFIK_DOCS_AUTH") return;
			if (payload.state !== nonce) return;

			if (payload.error) {
				cleanupPendingHandoff();
				setIsConnecting(false);
				setConnectError(String(payload.error));
				return;
			}

			const receivedToken = typeof payload.token === "string" ? payload.token.trim() : "";
			if (!receivedToken) return;

			cleanupPendingHandoff();
			setToken(receivedToken);
			setEmail(typeof payload.email === "string" && payload.email.trim() ? payload.email.trim() : null);
			setAuthSource("smart-agent");
			setIsConnecting(false);
			setConnectError(null);
			setIsConnectModalOpen(false);

			try {
				if (!popup.closed) popup.close();
			} catch {
				// Ignore cross-origin close restrictions
			}
		};

		window.addEventListener("message", onMessage);

		const pollTimer = window.setInterval(() => {
			try {
				if (popup.closed) {
					cleanupPendingHandoff();
					setIsConnecting(false);
				}
			} catch {
				// Ignore COOP errors while polling popup state
			}
		}, 400);

		const timeoutTimer = window.setTimeout(() => {
			cleanupPendingHandoff();
			setIsConnecting(false);
			setConnectError("timeout");
		}, 5 * 60 * 1000);

		pendingHandoffRef.current = {
			listener: onMessage,
			pollTimer,
			timeoutTimer,
		};
	}, [cleanupPendingHandoff]);

	const isConnected = Boolean(token && token.trim());

	const value = useMemo(
		() => ({
			token,
			email,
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
			openConnectModal,
			closeConnectModal,
			clearConnectError,
		}),
		[
			token,
			email,
			authSource,
			isConnected,
			isConnecting,
			connectError,
			isConnectModalOpen,
			connectModalTab,
			setManualToken,
			setEmailOtpSession,
			connectWithSmartAgent,
			disconnect,
			openConnectModal,
			closeConnectModal,
			clearConnectError,
		],
	);

	return (
		<VerifikAuthContext.Provider value={value}>
			{children}
		</VerifikAuthContext.Provider>
	);
}
