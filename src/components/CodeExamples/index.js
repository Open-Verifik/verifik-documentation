import React, { useMemo } from "react";
import CodeBlock from "@theme/CodeBlock";
import { useLanguage } from "@site/src/contexts/CodeLanguageContext";

const LANGUAGES = [
	{ value: "curl", label: "cURL", prism: "bash" },
	{ value: "node", label: "Node.js (fetch)", prism: "javascript" },
	{ value: "python", label: "Python", prism: "python" },
	{ value: "go", label: "Go", prism: "go" },
	{ value: "php", label: "PHP", prism: "php" },
	{ value: "java", label: "Java", prism: "java" },
	{ value: "csharp", label: "C#", prism: "csharp" },
];

const PRISM_BY_LANGUAGE = new Map(LANGUAGES.map((lang) => [lang.value, lang.prism]));

function buildFullUrl(baseUrl, url, params, query) {
	let finalUrl = url || "";
	if (params && typeof params === "object") {
		for (const [key, val] of Object.entries(params)) {
			finalUrl = finalUrl.replace(`{${key}}`, String(val));
		}
	}

	if (query && typeof query === "object") {
		const queryString = Object.entries(query)
			.filter(([, val]) => val !== undefined && val !== null)
			.map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(val))}`)
			.join("&");

		if (queryString) {
			finalUrl += finalUrl.includes("?") ? `&${queryString}` : `?${queryString}`;
		}
	}

	return `${baseUrl}${finalUrl}`;
}

function generateCurl(fullUrl, upperMethod, headers, body) {
	let curl = `curl -X ${upperMethod} "${fullUrl}"`;
	for (const [key, value] of Object.entries(headers)) {
		curl += ` \\\n  -H "${key}: ${value}"`;
	}
	if (body && upperMethod !== "GET") {
		const bodyString = typeof body === "string" ? body : JSON.stringify(body, null, 2);
		curl += ` \\\n  -d '${bodyString}'`;
	}
	return curl;
}

function generateNode(fullUrl, upperMethod, headers, body) {
	const headersString = Object.entries(headers)
		.map(([key, value]) => `    "${key}": "${value}"`)
		.join(",\n");

	let code = `const response = await fetch("${fullUrl}", {\n`;
	code += `  method: "${upperMethod}",\n`;
	code += `  headers: {\n${headersString}\n  }`;

	if (body && upperMethod !== "GET") {
		const payload = typeof body === "string" ? body : JSON.stringify(body, null, 2);
		code += `,\n  body: JSON.stringify(${payload})`;
	}

	code += `\n});\n\n`;
	code += `const data = await response.json();\n`;
	code += `console.log(data);`;
	return code;
}

function generatePython(fullUrl, upperMethod, headers, body) {
	let code = `import requests\n\n`;
	code += `url = "${fullUrl}"\n`;
	code += `headers = {\n`;
	for (const [key, value] of Object.entries(headers)) {
		code += `    "${key}": "${value}",\n`;
	}
	code += `}\n\n`;

	if (body && upperMethod !== "GET") {
		const payload = typeof body === "string" ? body : JSON.stringify(body, null, 4);
		code += `payload = ${payload}\n\n`;
		code += `response = requests.${upperMethod.toLowerCase()}(url, headers=headers, json=payload)\n`;
	} else {
		code += `response = requests.${upperMethod.toLowerCase()}(url, headers=headers)\n`;
	}

	code += `print(response.json())`;
	return code;
}

function generateGo(fullUrl, upperMethod, headers, body) {
	const hasBody = Boolean(body && upperMethod !== "GET");
	const imports = hasBody
		? `\t"bytes"\n\t"fmt"\n\t"io"\n\t"net/http"`
		: `\t"fmt"\n\t"io"\n\t"net/http"`;

	let code = `package main\n\nimport (\n${imports}\n)\n\nfunc main() {\n`;
	if (hasBody) {
		const bodyString = typeof body === "string" ? body : JSON.stringify(body, null, 2);
		code += `\tpayload := []byte(\`${bodyString}\`)\n`;
		code += `\treq, err := http.NewRequest("${upperMethod}", "${fullUrl}", bytes.NewBuffer(payload))\n`;
	} else {
		code += `\treq, err := http.NewRequest("${upperMethod}", "${fullUrl}", nil)\n`;
	}
	code += `\tif err != nil {\n\t\tpanic(err)\n\t}\n`;
	for (const [key, value] of Object.entries(headers)) {
		code += `\treq.Header.Set("${key}", "${value}")\n`;
	}
	code += `\n\tresp, err := http.DefaultClient.Do(req)\n`;
	code += `\tif err != nil {\n\t\tpanic(err)\n\t}\n`;
	code += `\tdefer resp.Body.Close()\n\n`;
	code += `\tbody, _ := io.ReadAll(resp.Body)\n`;
	code += `\tfmt.Println(string(body))\n}`;
	return code;
}

function generatePhp(fullUrl, upperMethod, headers, body) {
	const headerLines = Object.entries(headers)
		.map(([key, value]) => `    "${key}: ${value}"`)
		.join(",\n");

	let code = `<?php\n\n$ch = curl_init("${fullUrl}");\n`;
	code += `curl_setopt_array($ch, [\n`;
	code += `  CURLOPT_RETURNTRANSFER => true,\n`;
	code += `  CURLOPT_CUSTOMREQUEST => "${upperMethod}",\n`;
	code += `  CURLOPT_HTTPHEADER => [\n${headerLines}\n  ],\n`;

	if (body && upperMethod !== "GET") {
		const bodyString = typeof body === "string" ? body : JSON.stringify(body);
		code += `  CURLOPT_POSTFIELDS => '${bodyString.replace(/'/g, "\\'")}',\n`;
	}

	code += `]);\n\n`;
	code += `$response = curl_exec($ch);\ncurl_close($ch);\necho $response;\n`;
	return code;
}

function generateJava(fullUrl, upperMethod, headers, body) {
	const hasBody = Boolean(body && upperMethod !== "GET");
	let code = `import java.net.URI;\n`;
	code += `import java.net.http.HttpClient;\n`;
	code += `import java.net.http.HttpRequest;\n`;
	code += `import java.net.http.HttpResponse;\n\n`;
	code += `HttpClient client = HttpClient.newHttpClient();\n\n`;

	if (hasBody) {
		const bodyString = typeof body === "string" ? body : JSON.stringify(body);
		code += `String requestBody = ${JSON.stringify(bodyString)};\n\n`;
	}

	code += `HttpRequest request = HttpRequest.newBuilder()\n`;
	code += `    .uri(URI.create("${fullUrl}"))\n`;
	code += `    .method("${upperMethod}", ${hasBody ? "HttpRequest.BodyPublishers.ofString(requestBody)" : "HttpRequest.BodyPublishers.noBody()"})\n`;

	for (const [key, value] of Object.entries(headers)) {
		code += `    .header("${key}", "${value}")\n`;
	}

	code += `    .build();\n\n`;
	code += `HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\n`;
	code += `System.out.println(response.body());`;
	return code;
}

function generateCSharp(fullUrl, upperMethod, headers, body) {
	const hasBody = Boolean(body && upperMethod !== "GET");
	let code = `using System;\nusing System.Net.Http;\nusing System.Text;\n\n`;
	code += `using var client = new HttpClient();\n`;
	code += `using var request = new HttpRequestMessage(new HttpMethod("${upperMethod}"), "${fullUrl}");\n`;

	for (const [key, value] of Object.entries(headers)) {
		if (key.toLowerCase() === "content-type") continue;
		code += `request.Headers.TryAddWithoutValidation("${key}", "${value}");\n`;
	}

	if (hasBody) {
		const bodyString = typeof body === "string" ? body : JSON.stringify(body);
		code += `request.Content = new StringContent(${JSON.stringify(bodyString)}, Encoding.UTF8, "application/json");\n`;
	}

	code += `\nusing var response = await client.SendAsync(request);\n`;
	code += `var responseBody = await response.Content.ReadAsStringAsync();\n`;
	code += `Console.WriteLine(responseBody);`;
	return code;
}

function generateSnippet(language, fullUrl, method, headers, body) {
	const upperMethod = (method || "GET").toUpperCase();
	switch (language) {
		case "node":
			return generateNode(fullUrl, upperMethod, headers, body);
		case "python":
			return generatePython(fullUrl, upperMethod, headers, body);
		case "go":
			return generateGo(fullUrl, upperMethod, headers, body);
		case "php":
			return generatePhp(fullUrl, upperMethod, headers, body);
		case "java":
			return generateJava(fullUrl, upperMethod, headers, body);
		case "csharp":
			return generateCSharp(fullUrl, upperMethod, headers, body);
		case "curl":
		default:
			return generateCurl(fullUrl, upperMethod, headers, body);
	}
}

const CodeExamples = ({
	url,
	method = "GET",
	headers = {},
	body = null,
	params = {},
	query = {},
	baseUrl = "https://api.verifik.co/v3",
}) => {
	const { selectedLanguage, updateLanguage } = useLanguage();
	const activeLanguage = PRISM_BY_LANGUAGE.has(selectedLanguage) ? selectedLanguage : "curl";

	const { code, prismLanguage } = useMemo(() => {
		const fullUrl = buildFullUrl(baseUrl, url, params, query);
		const mergedHeaders = {
			"Content-Type": "application/json",
			Authorization: "Bearer <your_jwt_token>",
			...headers,
		};
		return {
			code: generateSnippet(activeLanguage, fullUrl, method, mergedHeaders, body),
			prismLanguage: PRISM_BY_LANGUAGE.get(activeLanguage) || "bash",
		};
	}, [activeLanguage, baseUrl, url, method, headers, body, params, query]);

	return (
		<div className="code-examples-container">
			<div className="code-examples-tabs-container" role="tablist" aria-label="Code example language">
				{LANGUAGES.map((lang) => {
					const isActive = activeLanguage === lang.value;
					return (
						<button
							key={lang.value}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => updateLanguage(lang.value)}
							className={`code-examples-tab-button ${isActive ? "active" : ""}`}
						>
							{lang.label}
						</button>
					);
				})}
			</div>

			<CodeBlock language={prismLanguage}>{code}</CodeBlock>
		</div>
	);
};

export default CodeExamples;
