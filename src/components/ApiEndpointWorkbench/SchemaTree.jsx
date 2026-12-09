import React, { useState, useCallback } from "react";
import { ChevronDown, ChevronRight, Check } from "lucide-react";
import styles from "./styles.module.css";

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
			resolvedPath = resolvedPath.replace(`{${key}}`, encodeURIComponent(String(val)));
		}
	});

	if (!resolvedPath.startsWith("/")) {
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
			([k, v]) => `${childPad}'${k.replace(/'/g, "\\'")}' => ${formatPhpValue(v, indent + 4)}`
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
	const hasBody = body !== null && body !== undefined && upperMethod !== "GET" && upperMethod !== "HEAD";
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
			const bodyStr = JSON.stringify(body, null, 2)
				.split("\n")
				.map((l, idx) => (idx === 0 ? l : `  ${l}`))
				.join("\n");
			lines.push(`  body: JSON.stringify(${bodyStr}),`);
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
			const jsonStr = JSON.stringify(body, null, 2);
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
		'client.DefaultRequestHeaders.Authorization =',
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
		const rawJson = JSON.stringify(body, null, 2);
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
	const fullUrl = `${String(baseUrl).replace(/\/+$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
	const lines = [
		`Integrate Verifik's "${title || `${upperMethod} ${path}`}" API endpoint into my backend.`,
		"",
		"## Endpoint",
		`- Method: ${upperMethod}`,
		`- URL: ${fullUrl}`,
	];
	if (summary) lines.push(`- Purpose: ${summary}`);
	if (timeoutMs) lines.push(`- Recommended client timeout: >= ${Math.round(timeoutMs / 1000)}s`);

	lines.push("", "## Required Headers");
	if (headers.length > 0) {
		headers.forEach((h) => {
			lines.push(`- ${h.name}: ${h.value}${h.required === false ? " (optional)" : " (required)"}`);
		});
	} else {
		lines.push("- Authorization: Bearer <VERIFIK_TOKEN> (server-side env var only)");
		lines.push(`- ${upperMethod === "GET" ? "Accept" : "Content-Type"}: application/json`);
	}

	const formatParams = (heading, list) => {
		if (!list || list.length === 0) return;
		lines.push("", `## ${heading}`);
		list.forEach((p) => {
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
		lines.push("", "## Sample Request URL", buildRequestUrl({ baseUrl, path, query: sampleQuery }));
	}
	if (upperMethod !== "GET" && sampleBody) {
		lines.push("", "## Sample JSON Request Body", "```json", JSON.stringify(sampleBody, null, 2), "```");
	}

	const okResponse = responses.find((r) => Number(r.status) >= 200 && Number(r.status) < 300) || responses[0];
	if (okResponse && okResponse.body) {
		lines.push(
			"",
			`## Sample Certified Response (${okResponse.label || okResponse.status})`,
			"```json",
			JSON.stringify(okResponse.body, null, 2),
			"```"
		);
	}

	if (aiNotes && aiNotes.length > 0) {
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

function SchemaNode({ param, depth = 0 }) {
	const hasChildren = Array.isArray(param.children) && param.children.length > 0;
	const [expanded, setExpanded] = useState(Boolean(param.defaultExpanded));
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
			? "required"
			: reqKind === "conditional"
				? "conditional"
				: "optional";

	return (
		<li className={styles.schemaItem}>
			<div className={styles.schemaRowTop}>
				<code className={styles.paramName}>{param.name}</code>
				{param.type && <span className={styles.paramType}>{param.type}</span>}
				<span className={`${styles.reqPill} ${reqClass}`}>{reqLabel}</span>
				{param.default !== undefined && (
					<span className={styles.defaultChip}>default: {formatDefaultValue(param.default)}</span>
				)}
				{param.value && <code className={styles.headerValCode}>{param.value}</code>}
			</div>

			{param.description && (
				<p className={styles.paramDesc}>{renderInlineMarkdown(param.description)}</p>
			)}

			{Array.isArray(param.enum) && param.enum.length > 0 && (
				<div className={styles.enumRow}>
					<span className={styles.enumLabel}>Allowed:</span>
					{param.enum.map((val) => {
						const isCopied = copiedEnum === val;
						return (
							<button
								key={String(val)}
								type="button"
								className={styles.enumChip}
								onClick={() => handleCopyEnum(val)}
								title="Click to copy value"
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
					<span>Example:</span>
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
							{expanded ? "Hide" : "Show"} {param.children.length}{" "}
							{param.children.length === 1 ? "property" : "properties"}
						</span>
					</button>
					{expanded && (
						<ul className={styles.nestedList}>
							{param.children.map((child) => (
								<SchemaNode key={child.name} param={child} depth={depth + 1} />
							))}
						</ul>
					)}
				</>
			)}
		</li>
	);
}

export default function SchemaTree({ title, items = [], badgeText = null, footnote = null }) {
	if (!items || items.length === 0) return null;

	return (
		<section className={styles.schemaSection} aria-label={title}>
			<div className={styles.schemaSectionHeader}>
				<h3 className={styles.schemaSectionTitle}>
					<span>{title}</span>
					<span className={styles.sectionCount}>{items.length}</span>
				</h3>
				{badgeText && <span className={styles.contentTypeTag}>{badgeText}</span>}
			</div>
			<ul className={styles.schemaList}>
				{items.map((param) => (
					<SchemaNode key={param.name} param={param} />
				))}
			</ul>
			{footnote && <div className={styles.footnote}>{renderInlineMarkdown(footnote)}</div>}
		</section>
	);
}
