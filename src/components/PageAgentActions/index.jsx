import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import {
	Check,
	ChevronDown,
	Copy,
	ExternalLink,
	FileCode2,
	Link2,
	MessageSquare,
	Search,
	Sparkles,
	Terminal,
} from "lucide-react";
import styles from "./styles.module.css";

const SITE_ORIGIN = "https://docs.verifik.co";
const MCP_SERVER_URL = "https://mcp.verifik.co/mcp";

// Precomputed UTF-8 base64 of {"url":"https://mcp.verifik.co/mcp","headers":{"Authorization":"Bearer YOUR_VERIFIK_API_TOKEN"}}
const CURSOR_HOSTED_CONFIG_B64 =
	"eyJ1cmwiOiJodHRwczovL21jcC52ZXJpZmlrLmNvL21jcCIsImhlYWRlcnMiOnsiQXV0aG9yaXphdGlvbiI6IkJlYXJlciBZT1VSX1ZFUklGSUtfQVBJX1RPS0VOIn19";
const CURSOR_DEEPLINK = `cursor://anysphere.cursor-deeplink/mcp/install?name=verifik&config=${encodeURIComponent(CURSOR_HOSTED_CONFIG_B64)}`;
const VSCODE_DEEPLINK = `vscode:mcp/install?${encodeURIComponent(
	JSON.stringify({
		name: "verifik",
		type: "http",
		url: MCP_SERVER_URL,
		headers: {
			Authorization: "Bearer ${input:verifikToken}",
		},
	}),
)}`;

const LOCALE_LABELS = {
	en: {
		copyPage: "Copy page",
		copied: "Copied",
		mcpCopied: "MCP URL copied",
		moreActions: "More AI & Markdown actions",
		copyMarkdown: "Copy page",
		copyMarkdownDesc: "Copy clean Markdown for LLMs",
		viewMarkdown: "View as Markdown",
		viewMarkdownDesc: "Open raw .md mirror in new tab",
		openClaude: "Open in Claude",
		openClaudeDesc: "Ask Claude about this page",
		openChatGpt: "Open in ChatGPT",
		openChatGptDesc: "Ask ChatGPT about this page",
		openPerplexity: "Open in Perplexity",
		openPerplexityDesc: "Research this page in Perplexity",
		copyMcpUrl: "Copy MCP Server URL",
		copyMcpUrlDesc: "https://mcp.verifik.co/mcp",
		connectCursor: "Connect to Cursor",
		connectCursorDesc: "1-click MCP install in Cursor",
		connectVsCode: "Connect to VS Code",
		connectVsCodeDesc: "1-click MCP install in VS Code",
		sectionPage: "This Page",
		sectionAskAi: "Open in AI",
		sectionMcp: "Connect Verifik MCP",
	},
	es: {
		copyPage: "Copiar página",
		copied: "Copiado",
		mcpCopied: "URL MCP copiada",
		moreActions: "Más acciones de IA y Markdown",
		copyMarkdown: "Copiar página",
		copyMarkdownDesc: "Copiar Markdown limpio para LLMs",
		viewMarkdown: "Ver como Markdown",
		viewMarkdownDesc: "Abrir espejo .md en nueva pestaña",
		openClaude: "Abrir en Claude",
		openClaudeDesc: "Consultar esta página en Claude",
		openChatGpt: "Abrir en ChatGPT",
		openChatGptDesc: "Consultar esta página en ChatGPT",
		openPerplexity: "Abrir en Perplexity",
		openPerplexityDesc: "Investigar esta página en Perplexity",
		copyMcpUrl: "Copiar URL del servidor MCP",
		copyMcpUrlDesc: "https://mcp.verifik.co/mcp",
		connectCursor: "Conectar a Cursor",
		connectCursorDesc: "Instalar MCP en Cursor con 1 clic",
		connectVsCode: "Conectar a VS Code",
		connectVsCodeDesc: "Instalar MCP en VS Code con 1 clic",
		sectionPage: "Esta página",
		sectionAskAi: "Abrir en IA",
		sectionMcp: "Conectar Verifik MCP",
	},
	fr: {
		copyPage: "Copier la page",
		copied: "Copié",
		mcpCopied: "URL MCP copiée",
		moreActions: "Plus d'actions IA et Markdown",
		copyMarkdown: "Copier la page",
		copyMarkdownDesc: "Copier en Markdown pour les LLMs",
		viewMarkdown: "Voir en Markdown",
		viewMarkdownDesc: "Ouvrir le miroir .md dans un onglet",
		openClaude: "Ouvrir dans Claude",
		openClaudeDesc: "Interroger Claude sur cette page",
		openChatGpt: "Ouvrir dans ChatGPT",
		openChatGptDesc: "Interroger ChatGPT sur cette page",
		openPerplexity: "Ouvrir dans Perplexity",
		openPerplexityDesc: "Rechercher cette page sur Perplexity",
		copyMcpUrl: "Copier l'URL du serveur MCP",
		copyMcpUrlDesc: "https://mcp.verifik.co/mcp",
		connectCursor: "Connecter à Cursor",
		connectCursorDesc: "Installer MCP dans Cursor en 1 clic",
		connectVsCode: "Connecter à VS Code",
		connectVsCodeDesc: "Installer MCP dans VS Code en 1 clic",
		sectionPage: "Cette page",
		sectionAskAi: "Ouvrir dans l'IA",
		sectionMcp: "Connecter Verifik MCP",
	},
	pt: {
		copyPage: "Copiar página",
		copied: "Copiado",
		mcpCopied: "URL MCP copiada",
		moreActions: "Mais ações de IA e Markdown",
		copyMarkdown: "Copiar página",
		copyMarkdownDesc: "Copiar Markdown limpo para LLMs",
		viewMarkdown: "Ver como Markdown",
		viewMarkdownDesc: "Abrir espelho .md em nova aba",
		openClaude: "Abrir no Claude",
		openClaudeDesc: "Perguntar ao Claude sobre esta página",
		openChatGpt: "Abrir no ChatGPT",
		openChatGptDesc: "Perguntar ao ChatGPT sobre esta página",
		openPerplexity: "Abrir no Perplexity",
		openPerplexityDesc: "Pesquisar esta página no Perplexity",
		copyMcpUrl: "Copiar URL do servidor MCP",
		copyMcpUrlDesc: "https://mcp.verifik.co/mcp",
		connectCursor: "Conectar ao Cursor",
		connectCursorDesc: "Instalar MCP no Cursor em 1 clique",
		connectVsCode: "Conectar ao VS Code",
		connectVsCodeDesc: "Instalar MCP no VS Code em 1 clique",
		sectionPage: "Esta página",
		sectionAskAi: "Abrir em IA",
		sectionMcp: "Conectar Verifik MCP",
	},
	ko: {
		copyPage: "페이지 복사",
		copied: "복사됨",
		mcpCopied: "MCP URL 복사됨",
		moreActions: "AI 및 Markdown 작업 더보기",
		copyMarkdown: "페이지 복사",
		copyMarkdownDesc: "LLM용 깔끔한 Markdown 복사",
		viewMarkdown: "Markdown으로 보기",
		viewMarkdownDesc: "새 탭에서 원본 .md 파일 열기",
		openClaude: "Claude에서 열기",
		openClaudeDesc: "이 페이지에 대해 Claude에게 질문",
		openChatGpt: "ChatGPT에서 열기",
		openChatGptDesc: "이 페이지에 대해 ChatGPT에게 질문",
		openPerplexity: "Perplexity에서 열기",
		openPerplexityDesc: "Perplexity에서 이 페이지 탐색",
		copyMcpUrl: "MCP 서버 URL 복사",
		copyMcpUrlDesc: "https://mcp.verifik.co/mcp",
		connectCursor: "Cursor에 연결",
		connectCursorDesc: "Cursor에 원클릭 MCP 설치",
		connectVsCode: "VS Code에 연결",
		connectVsCodeDesc: "VS Code에 원클릭 MCP 설치",
		sectionPage: "현재 페이지",
		sectionAskAi: "AI에서 열기",
		sectionMcp: "Verifik MCP 연결",
	},
	ja: {
		copyPage: "ページをコピー",
		copied: "コピー済み",
		mcpCopied: "MCP URLをコピーしました",
		moreActions: "その他の AI・Markdown アクション",
		copyMarkdown: "ページをコピー",
		copyMarkdownDesc: "LLM向けにMarkdownをコピー",
		viewMarkdown: "Markdownで表示",
		viewMarkdownDesc: "新しいタブで .md ミラーを開く",
		openClaude: "Claudeで開く",
		openClaudeDesc: "このページについてClaudeに質問",
		openChatGpt: "ChatGPTで開く",
		openChatGptDesc: "このページについてChatGPTに質問",
		openPerplexity: "Perplexityで開く",
		openPerplexityDesc: "Perplexityでこのページを調べる",
		copyMcpUrl: "MCPサーバーURLをコピー",
		copyMcpUrlDesc: "https://mcp.verifik.co/mcp",
		connectCursor: "Cursorに接続",
		connectCursorDesc: "CursorへワンクリックでMCP導入",
		connectVsCode: "VS Codeに接続",
		connectVsCodeDesc: "VS CodeへワンクリックでMCP導入",
		sectionPage: "このページ",
		sectionAskAi: "AIで開く",
		sectionMcp: "Verifik MCPに接続",
	},
	"zh-CN": {
		copyPage: "复制页面",
		copied: "已复制",
		mcpCopied: "已复制 MCP 地址",
		moreActions: "更多 AI 与 Markdown 操作",
		copyMarkdown: "复制页面",
		copyMarkdownDesc: "复制适用于 LLM 的纯净 Markdown",
		viewMarkdown: "以 Markdown 查看",
		viewMarkdownDesc: "在新标签页打开原始 .md 文件",
		openClaude: "在 Claude 中打开",
		openClaudeDesc: "向 Claude 提问当前文档",
		openChatGpt: "在 ChatGPT 中打开",
		openChatGptDesc: "向 ChatGPT 提问当前文档",
		openPerplexity: "在 Perplexity 中打开",
		openPerplexityDesc: "在 Perplexity 中检索此文档",
		copyMcpUrl: "复制 MCP 服务器地址",
		copyMcpUrlDesc: "https://mcp.verifik.co/mcp",
		connectCursor: "连接到 Cursor",
		connectCursorDesc: "一键在 Cursor 安装 Verifik MCP",
		connectVsCode: "连接到 VS Code",
		connectVsCodeDesc: "一键在 VS Code 安装 Verifik MCP",
		sectionPage: "当前页面",
		sectionAskAi: "在 AI 中打开",
		sectionMcp: "连接 Verifik MCP",
	},
};

function detectLocale(pathname) {
	if (!pathname) return "en";
	if (pathname.startsWith("/verifik-es/") || pathname === "/verifik-es" || pathname.startsWith("/docs-es/") || pathname.startsWith("/doc-es/")) {
		return "es";
	}
	if (pathname.startsWith("/verifik-fr/") || pathname === "/verifik-fr") return "fr";
	if (pathname.startsWith("/verifik-pt/") || pathname === "/verifik-pt") return "pt";
	if (pathname.startsWith("/verifik-ko/") || pathname === "/verifik-ko") return "ko";
	if (pathname.startsWith("/verifik-ja/") || pathname === "/verifik-ja") return "ja";
	if (pathname.startsWith("/verifik-zh/") || pathname === "/verifik-zh") return "zh-CN";
	return "en";
}

function toMdPath(pathname) {
	const clean = String(pathname || "/")
		.split("?")[0]
		.split("#")[0]
		.replace(/\/+$/, "");
	if (!clean || clean === "/") return "/index.md";
	if (clean.endsWith(".md")) return clean;
	return `${clean}.md`;
}

function domToMarkdownFallback(title, canonicalUrl) {
	if (typeof document === "undefined") {
		return `# ${title || "Verifik Documentation"}\n\nSource: ${canonicalUrl}\n`;
	}
	const root = document.querySelector("article .markdown") || document.querySelector("article");
	if (!root) {
		return `# ${title || document.title}\n\nSource: ${canonicalUrl}\n`;
	}

	const lines = [];
	if (title && !root.querySelector("h1")) {
		lines.push(`# ${title}`, "");
	}
	lines.push(`> Source: ${canonicalUrl}`, "");

	const blocks = root.querySelectorAll("h1, h2, h3, h4, h5, h6, p, pre, table, ul, ol, blockquote");
	const visited = new Set();

	blocks.forEach((el) => {
		if (el.closest("[data-agent-actions='true']")) return;
		// Skip elements nested inside an already handled table/blockquote/pre/list
		let parent = el.parentElement;
		while (parent && parent !== root) {
			if (visited.has(parent)) return;
			parent = parent.parentElement;
		}
		visited.add(el);

		const tag = el.tagName.toLowerCase();
		if (/^h[1-6]$/.test(tag)) {
			const level = Number(tag[1]);
			const text = el.textContent.replace(/#$/, "").trim();
			if (text) lines.push(`${"#".repeat(level)} ${text}`, "");
			return;
		}
		if (tag === "pre") {
			const codeEl = el.querySelector("code");
			const langMatch = (codeEl?.className || el.className || "").match(/language-([a-z0-9_-]+)/i);
			const lang = langMatch ? langMatch[1] : "";
			const codeText = (codeEl ? codeEl.innerText : el.innerText).trimEnd();
			lines.push(`\`\`\`${lang}`, codeText, "```", "");
			return;
		}
		if (tag === "table") {
			const rows = Array.from(el.querySelectorAll("tr"));
			if (!rows.length) return;
			rows.forEach((tr, rowIndex) => {
				const cells = Array.from(tr.querySelectorAll("th, td")).map((c) =>
					c.innerText.replace(/\s+/g, " ").replace(/\\/g, "\\\\").replace(/\|/g, "\\|").trim(),
				);
				if (!cells.length) return;
				lines.push(`| ${cells.join(" | ")} |`);
				if (rowIndex === 0) {
					lines.push(`| ${cells.map(() => "---").join(" | ")} |`);
				}
			});
			lines.push("");
			return;
		}
		if (tag === "ul" || tag === "ol") {
			const items = Array.from(el.children).filter((c) => c.tagName.toLowerCase() === "li");
			items.forEach((li, idx) => {
				const text = li.innerText.replace(/\s+/g, " ").trim();
				if (text) lines.push(`${tag === "ol" ? `${idx + 1}.` : "-"} ${text}`);
			});
			lines.push("");
			return;
		}
		if (tag === "blockquote") {
			const text = el.innerText.trim();
			if (text) {
				lines.push(
					...text.split("\n").map((l) => `> ${l}`),
					"",
				);
			}
			return;
		}
		const text = el.innerText.trim();
		if (text) lines.push(text, "");
	});

	return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

export default function PageAgentActions({ title, permalink }) {
	const location = useLocation();
	const rawId = useId();
	const menuId = `verifik-page-agent-menu-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

	const pathname = permalink || location.pathname || "/";
	const locale = detectLocale(pathname);
	const t = LOCALE_LABELS[locale] || LOCALE_LABELS.en;

	const mdPath = useMemo(() => toMdPath(pathname), [pathname]);
	const canonicalHtmlUrl = useMemo(() => {
		const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
		return `${SITE_ORIGIN}${clean.endsWith("/") ? clean : `${clean}/`}`;
	}, [pathname]);
	const canonicalMdUrl = useMemo(() => `${SITE_ORIGIN}${mdPath}`, [mdPath]);

	const aiQuery = useMemo(() => {
		const pageLabel = title ? `"${title}"` : "this Verifik documentation page";
		return `Read ${canonicalMdUrl} (${pageLabel}) and help me integrate it cleanly. Follow Verifik's MCP safe discovery rules (${SITE_ORIGIN}/skill.md).`;
	}, [canonicalMdUrl, title]);

	const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(aiQuery)}`;
	const chatGptUrl = `https://chatgpt.com/?q=${encodeURIComponent(aiQuery)}`;
	const perplexityUrl = `https://www.perplexity.ai/search?q=${encodeURIComponent(aiQuery)}`;

	const [copyState, setCopyState] = useState("idle"); // "idle" | "page" | "mcp"
	const [fallbackStyle, setFallbackStyle] = useState(undefined);
	const [isOpen, setIsOpen] = useState(false);

	const anchorRef = useRef(null);
	const popoverRef = useRef(null);
	const timerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
				timerRef.current = null;
			}
		};
	}, []);

	const updateFallbackPosition = useCallback(() => {
		if (typeof window === "undefined" || !anchorRef.current) return;
		const supportsAnchor =
			typeof CSS !== "undefined" &&
			typeof CSS.supports === "function" &&
			CSS.supports("position-area", "block-end");
		if (supportsAnchor) {
			setFallbackStyle(undefined);
			return;
		}
		const rect = anchorRef.current.getBoundingClientRect();
		const menuWidth = 288;
		const rightOffset = Math.max(12, window.innerWidth - rect.right);
		const clampedRight =
			window.innerWidth - rightOffset - menuWidth < 12
				? Math.max(12, window.innerWidth - menuWidth - 12)
				: rightOffset;
		const maxTop = Math.max(12, window.innerHeight - 440);
		const top = Math.min(rect.bottom + 8, maxTop);
		setFallbackStyle({
			top: `${Math.round(top)}px`,
			right: `${Math.round(clampedRight)}px`,
			left: "auto",
			bottom: "auto",
		});
	}, []);

	useEffect(() => {
		const popEl = popoverRef.current;
		if (!popEl) return undefined;

		const handleToggle = (event) => {
			const open = event.newState === "open";
			setIsOpen(open);
			if (open) updateFallbackPosition();
		};

		popEl.addEventListener("toggle", handleToggle);
		return () => popEl.removeEventListener("toggle", handleToggle);
	}, [updateFallbackPosition]);

	useEffect(() => {
		if (!isOpen) return undefined;
		const handleReposition = () => updateFallbackPosition();
		window.addEventListener("resize", handleReposition, { passive: true });
		window.addEventListener("scroll", handleReposition, { passive: true });
		return () => {
			window.removeEventListener("resize", handleReposition);
			window.removeEventListener("scroll", handleReposition);
		};
	}, [isOpen, updateFallbackPosition]);

	const closePopover = useCallback(() => {
		try {
			popoverRef.current?.hidePopover?.();
		} catch {
			// Ignore if already closed or unsupported
		}
	}, []);

	const flashCopied = useCallback((kind) => {
		setCopyState(kind);
		if (timerRef.current) clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => {
			setCopyState("idle");
			timerRef.current = null;
		}, 2200);
	}, []);

	const handleCopyPage = useCallback(async () => {
		let markdown = "";
		try {
			const res = await fetch(mdPath, {
				headers: { Accept: "text/markdown, text/plain;q=0.9" },
			});
			if (res.ok) {
				const text = await res.text();
				const trimmed = text.trim();
				if (trimmed && !/^<!doctype\s+html/i.test(trimmed) && !/^<html\b/i.test(trimmed)) {
					markdown = text;
				}
			}
		} catch {
			// Fall back to DOM extraction below
		}

		if (!markdown) {
			markdown = domToMarkdownFallback(title, canonicalHtmlUrl);
		}

		try {
			await navigator.clipboard.writeText(markdown);
			flashCopied("page");
		} catch {
			// Fallback copy via temporary textarea
			const ta = document.createElement("textarea");
			ta.value = markdown;
			ta.setAttribute("readonly", "");
			ta.style.position = "fixed";
			ta.style.opacity = "0";
			document.body.appendChild(ta);
			ta.select();
			document.execCommand("copy");
			document.body.removeChild(ta);
			flashCopied("page");
		}
		closePopover();
	}, [mdPath, title, canonicalHtmlUrl, flashCopied, closePopover]);

	const handleCopyMcp = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(MCP_SERVER_URL);
			flashCopied("mcp");
		} catch {
			// Ignore clipboard rejection
		}
		closePopover();
	}, [flashCopied, closePopover]);

	const handleToggleClick = useCallback(() => {
		updateFallbackPosition();
		// Native popoverTarget handles toggling in modern browsers; manual fallback for browsers without Popover API
		const popEl = popoverRef.current;
		if (popEl && typeof popEl.togglePopover !== "function") {
			setIsOpen((prev) => !prev);
		}
	}, [updateFallbackPosition]);

	return (
		<div className={styles.root} data-agent-actions="true">
			<div ref={anchorRef} className={styles.splitGroup}>
				<button
					type="button"
					className={styles.primaryBtn}
					onClick={handleCopyPage}
					title={t.copyMarkdownDesc}
				>
					{copyState === "page" ? (
						<Check size={14} className={styles.successIcon} aria-hidden="true" />
					) : (
						<Copy size={14} aria-hidden="true" />
					)}
					<span>
						{copyState === "page" ? t.copied : copyState === "mcp" ? t.mcpCopied : t.copyPage}
					</span>
				</button>
				<button
					type="button"
					className={styles.caretBtn}
					popoverTarget={menuId}
					onClick={handleToggleClick}
					aria-label={t.moreActions}
					aria-expanded={isOpen}
					aria-haspopup="menu"
					aria-controls={menuId}
				>
					<ChevronDown size={14} className={isOpen ? styles.caretOpen : ""} aria-hidden="true" />
				</button>
			</div>

			<div
				ref={popoverRef}
				id={menuId}
				popover="auto"
				role="menu"
				className={styles.popoverMenu}
				style={fallbackStyle}
			>
				<div className={styles.menuSectionLabel}>{t.sectionPage}</div>
				<button type="button" role="menuitem" className={styles.menuItem} onClick={handleCopyPage}>
					<span className={styles.menuIcon}>
						{copyState === "page" ? <Check size={15} className={styles.successIcon} /> : <Copy size={15} />}
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.copyMarkdown}</span>
						<span className={styles.menuDesc}>{t.copyMarkdownDesc}</span>
					</span>
				</button>

				<a
					role="menuitem"
					href={mdPath}
					target="_blank"
					rel="noopener noreferrer"
					className={styles.menuItem}
					onClick={closePopover}
				>
					<span className={styles.menuIcon}>
						<FileCode2 size={15} />
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.viewMarkdown}</span>
						<span className={styles.menuDesc}>{t.viewMarkdownDesc}</span>
					</span>
					<ExternalLink size={12} className={styles.extIcon} aria-hidden="true" />
				</a>

				<div className={styles.menuDivider} role="separator" />
				<div className={styles.menuSectionLabel}>{t.sectionAskAi}</div>

				<a
					role="menuitem"
					href={claudeUrl}
					target="_blank"
					rel="noopener noreferrer"
					className={styles.menuItem}
					onClick={closePopover}
				>
					<span className={styles.menuIcon}>
						<Sparkles size={15} />
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.openClaude}</span>
						<span className={styles.menuDesc}>{t.openClaudeDesc}</span>
					</span>
					<ExternalLink size={12} className={styles.extIcon} aria-hidden="true" />
				</a>

				<a
					role="menuitem"
					href={chatGptUrl}
					target="_blank"
					rel="noopener noreferrer"
					className={styles.menuItem}
					onClick={closePopover}
				>
					<span className={styles.menuIcon}>
						<MessageSquare size={15} />
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.openChatGpt}</span>
						<span className={styles.menuDesc}>{t.openChatGptDesc}</span>
					</span>
					<ExternalLink size={12} className={styles.extIcon} aria-hidden="true" />
				</a>

				<a
					role="menuitem"
					href={perplexityUrl}
					target="_blank"
					rel="noopener noreferrer"
					className={styles.menuItem}
					onClick={closePopover}
				>
					<span className={styles.menuIcon}>
						<Search size={15} />
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.openPerplexity}</span>
						<span className={styles.menuDesc}>{t.openPerplexityDesc}</span>
					</span>
					<ExternalLink size={12} className={styles.extIcon} aria-hidden="true" />
				</a>

				<div className={styles.menuDivider} role="separator" />
				<div className={styles.menuSectionLabel}>{t.sectionMcp}</div>

				<button type="button" role="menuitem" className={styles.menuItem} onClick={handleCopyMcp}>
					<span className={styles.menuIcon}>
						{copyState === "mcp" ? <Check size={15} className={styles.successIcon} /> : <Link2 size={15} />}
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.copyMcpUrl}</span>
						<span className={styles.menuDesc}>{t.copyMcpUrlDesc}</span>
					</span>
				</button>

				<a role="menuitem" href={CURSOR_DEEPLINK} className={styles.menuItem} onClick={closePopover}>
					<span className={styles.menuIcon}>
						<Terminal size={15} />
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.connectCursor}</span>
						<span className={styles.menuDesc}>{t.connectCursorDesc}</span>
					</span>
					<ExternalLink size={12} className={styles.extIcon} aria-hidden="true" />
				</a>

				<a role="menuitem" href={VSCODE_DEEPLINK} className={styles.menuItem} onClick={closePopover}>
					<span className={styles.menuIcon}>
						<Terminal size={15} />
					</span>
					<span className={styles.menuText}>
						<span className={styles.menuTitle}>{t.connectVsCode}</span>
						<span className={styles.menuDesc}>{t.connectVsCodeDesc}</span>
					</span>
					<ExternalLink size={12} className={styles.extIcon} aria-hidden="true" />
				</a>
			</div>
		</div>
	);
}
