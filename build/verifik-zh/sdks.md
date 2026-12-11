# SDK 与集成方式

> 按需选择最适合的 Verifik 集成方式：托管 Web 重定向与 Iframe 流程、自托管 REST API、生物识别相机采集模式、SmartAccess OIDC/通行密钥或 Verifik MCP。
> Canonical docs: https://docs.verifik.co/verifik-zh/sdks/

Verifik 的架构设计让您无需受限于臃肿的专有 SDK。您可以自由选择 **托管无代码流程**、适用于任意语言的 **标准 REST API**、**基于标准的 OIDC / WebAuthn**，或通过 **`@verifik/mcp` 实现原生 AI 代理集成**。

## 集成方式对比矩阵

| 集成方式 | 适用场景 | 接入工作量 | 前端要求 | 核心文档 |
| :--- | :--- | :--- | :--- | :--- |
| **托管 Web 重定向 / Iframe** | 最快上线 KYC/KYB 注册核验（`SmartEnroll`）与无密码登录（`SmartAccess`） | 分钟级 | 重定向链接或 `<iframe>` | [SmartEnroll](/verifik-zh/smartenroll/)、[SmartAccess](/verifik-zh/smartaccess/) |
| **自托管 REST API** | 完全掌控 240+ 个国家/地区官方端点（身份、KYB、车辆、背景核查）及活体检测的 UX | 小时级 | 自定义前端或仅后端调用 | [API 参考](/verifik-zh/api-reference/overview/) |
| **生物识别 Web / 移动端采集** | 自定义相机采集以接入人脸 PAD（`iBeta L2`）与证件活体检测 | 1–2 天 | WebRTC / iOS / Android 相机 | [人脸图像要求](/verifik-zh/biometrics/face-image-requirements/)、[证件活体检测](/verifik-zh/resources/document-liveness/) |
| **SmartAccess OIDC 与通行密钥** | 基于标准 OAuth 2.0 / OIDC、PKCE（`S256`）、通行密钥与 TOTP 的即插即用认证 | 小时级 | 任意 OIDC 客户端库或 `@verifik/access*` | [SmartAccess SDK](/verifik-zh/access/sdks/)、[OIDC 与 JWKS](/verifik-zh/access/oidc-and-jwks/) |
| **Verifik MCP（`@verifik/mcp`）** | 在 Cursor、Claude Code、VS Code、Codex 中实现自主检索与集成 | 2 分钟 | 无需前端（AI 代理驱动） | [AI 与 MCP](/verifik-zh/ai/mcp/)、[代理技能](/verifik-zh/ai/skills/) |

---

## 1. 托管 Web 流程（重定向与 Iframe）

无需自行开发相机引导遮罩、OTP 重试逻辑或证件裁剪界面，即可直接上线完整的身份验证或登录流程。

- **SmartEnroll** 负责处理注册表单、邮件/短信/WhatsApp OTP、证件扫描、证件活体检测、人脸活体检测及官方登记库核验，完成后重定向回您的 `redirectUrl` 并向后端发送签名 Webhook。
- **SmartAccess** 提供支持通行密钥、魔法链接、TOTP MFA 与操作绑定阶跃认证的托管无密码登录体验。
- **开源托管 Web SDK**：所有 `access.verifik.co` 托管流程均由 [`Open-Verifik/web-sdk`](https://github.com/Open-Verifik/web-sdk) 强力驱动（支持 10 种语言的界面，内置相机采集、WebAuthn 及 PDF417 条码扫描）。
- **配套 API**：支持预先创建会话并在服务端查询验证结果：请参阅 [SmartEnroll 配套 API](/verifik-zh/smartenroll/smartenroll-api-companion/)。

| 托管流程（`access.verifik.co`） | URL 模式 | 适用场景 |
| :--- | :--- | :--- |
| **SmartAccess 登录** | `https://access.verifik.co/sign-in/{projectId}` | 无密码 OTP、通行密钥、魔法链接、TOTP MFA、OIDC |
| **SmartEnroll（KYC v2）** | `https://access.verifik.co/verify/{projectId}` | 终端用户身份入驻（表单、OCR、证件活体、人脸活体） |
| **会话交接 / 恢复** | `https://access.verifik.co/s/{code}` | 用于可恢复核验流程的短码续接链接 |
| **操作绑定阶跃认证** | `https://access.verifik.co/step-up/{challengeId}` | 失败关闭的 AAL2 质询（通行密钥、TOTP、人脸活体、HumanID、KYC），返回 ES256 JWKS 证明 |
| **托管安全门户** | `https://access.verifik.co/account/security` | 终端用户自助管理通行密钥、活跃会话及 TOTP MFA |
| **企业认证（KYB）** | `https://access.verifik.co/verify-business` · `/k/{code}` | 企业档案、证照文件与法定代表人 KYC 核验 |
| **SmartLink v3** | `https://access.verifik.co/l/{code}` | 可分享的一键托管验证链接 |

```html
<!-- 嵌入托管的 SmartEnroll v2（verify）或 SmartAccess（sign-in）流程，并授予相机与通行密钥权限 -->
<iframe
  src="https://access.verifik.co/verify/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Verifik 验证流程"
></iframe>
```

> **INFO: 请将令牌保留在服务端**
托管项目 URL 使用的是公开项目标识符。切勿在浏览器 JavaScript 或移动应用二进制包中暴露您的 `VERIFIK_TOKEN` 或 `VERIFIK_API_TOKEN` JWT。

---

## 2. 自托管 REST API

所有 Verifik 端点均托管于 `https://api.verifik.co`（`/v2/...` 与 `/v3/...`），并通过标准请求头 `Authorization: Bearer ` 进行认证。直接使用技术栈原生 HTTP 客户端即可，无需引入沉重的封装库。

#### Node.js (fetch)

```javascript
export async function verifikGet(path, params = {}) {
  const url = new URL(path, "https://api.verifik.co");
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }

  const res = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    signal: AbortSignal.timeout(25_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Verifik ${res.status}: ${err.code || "ERROR"} - ${err.message || res.statusText}`);
  }
  return res.json();
}

// 示例：哥伦比亚身份证（Cédula）核验
const person = await verifikGet("/v2/co/cedula", {
  documentType: "CC",
  documentNumber: "123456789",
});
```

#### Python (requests)

```python
import os
import requests

SESSION = requests.Session()
SESSION.headers.update({
    "Accept": "application/json",
    "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
})

def verifik_get(path: str, params: dict) -> dict:
    resp = SESSION.get(f"https://api.verifik.co{path}", params=params, timeout=25)
    resp.raise_for_status()
    return resp.json()

person = verifik_get("/v2/co/cedula", {"documentType": "CC", "documentNumber": "123456789"})
```

#### Go (net/http)

```go
req, err := http.NewRequest("GET", "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789", nil)
if err != nil {
	return err
}
req.Header.Set("Accept", "application/json")
req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))

client := &http.Client{Timeout: 25 * time.Second}
resp, err := client.Do(req)
```

#### PHP (cURL)

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789");
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 25,
    CURLOPT_HTTPHEADER => [
        "Accept: application/json",
        "Authorization: Bearer " . getenv("VERIFIK_TOKEN"),
    ],
]);
$result = json_decode(curl_exec($ch), true);
curl_close($ch);
```

---

## 3. 生物识别 Web 与移动端采集规范

当您在 Web（WebRTC `getUserMedia`）、iOS（`AVFoundation`）或 Android（`CameraX`）上构建自定义相机 UI 以对接 Verifik 生物识别与证件防伪 API 时，请遵循以下规范：

### 人脸活体检测与比对（`POST /v2/face-recognition/liveness`）
- **单帧 iBeta Level 2 PAD** —— 无需繁琐的转头或眨眼动作配合。
- 在光线充足的环境下拍摄正面人像，人脸边界框尺寸至少为 **`224×224` px**，边缘留白至少 **`25` px**，瞳距 **`≥ 80` px**，俯仰/偏航角不超过 **`±30°`**。
- 准确传入 `os: "IOS" | "ANDROID" | "DESKTOP"`，确保质量阈值匹配对应采集平台。
- 拒绝原因代码与用户拍摄引导请参阅 [人脸图像要求](/verifik-zh/biometrics/face-image-requirements/)。

### 证件活体检测（`POST /v2/document-liveness`）
- 将完整证件放置在亚光、高对比度表面上进行拍摄，避免出现强烈闪光反光。
- 支持传入原始 Base64、`data:image/...;base64,...` 或白名单内的 Verifik HTTPS URL（`JPEG`、`PNG`、`WebP`、`HEIC`，最大 **`8 MB`**）。
- 针对每项核验独立调优 `SOFT` / `REGULAR` / `HARD` 校准级别 —— 可在 [交互式演示与证件活体模拟器](/verifik-zh/demos/) 中在线测试。

---

## 4. SmartAccess SDK 与基于标准的认证（OIDC 与通行密钥）

使用我们的官方零依赖 SDK（`@verifik/access`、`@verifik/access-react`、`@verifik/access-nextjs`、`@verifik/access-angular`），或接入任意标准 OIDC 库（`next-auth`、`openid-client`、`passport-openidconnect`、iOS/Android 的 `AppAuth`）：

- **官方 npm 开发包**：
  - [`@verifik/access`](/verifik-zh/access/sdks/core/) — 零依赖核心 TypeScript SDK（gzip 压缩后约 `9.2 KB`；支持浏览器、Node.js 18+ 与 Edge）
  - [`@verifik/access-react`](/verifik-zh/access/sdks/react/) — React 18+/19+ Context、Hooks、`SignInButton` 与 `StepUpGuard`
  - [`@verifik/access-nextjs`](/verifik-zh/access/sdks/nextjs/) — Next.js App Router BFF 路由处理器、Edge Middleware 与 `__Host-` AES-GCM 加密密封 Cookie
  - [`@verifik/access-angular`](/verifik-zh/access/sdks/angular/) — Angular 17+ 独立 Provider、Signals、函数式路由守卫与来源受限拦截器
  - 查看完整的 **[SmartAccess SDK 概览](/verifik-zh/access/sdks/)**
- **发现端点**：`/.well-known/openid-configuration`
- **公钥集**：`/.well-known/jwks.json`
- **安全特性**：授权码 + PKCE（`S256`）、带重用检测的刷新令牌轮换、FIDO2/WebAuthn 通行密钥（`acr: "aal2"`）、5 种验证因素的阶跃认证、[托管 `/account/security` 安全门户](/verifik-zh/access/security-portal/)以及 HMAC-SHA256 签名的 `auth.*` Webhook。

    - [OIDC 提供商与 ES256 JWKS](/verifik-zh/access/oidc-and-jwks/): 配置授权码 + PKCE 流程，通过轮换 JWKS 离线校验 ID 令牌，并安全地轮换刷新令牌。

    - [通行密钥、魔法链接与 TOTP](/verifik-zh/access/passkeys-magic-links-mfa/): 接入硬件级 WebAuthn 通行密钥、单次有效魔法链接以及 RFC 6238 验证器应用 MFA。

---

## 5. AI 代理与 `@verifik/mcp`

通过官方 MCP 服务器与 npm 工具包，为 Cursor、Claude Code、VS Code Copilot 或 OpenAI Codex 配备实时、模式精确的 Verifik 工具能力：

#### 托管 MCP (HTTP)

```bash
# Claude Code — Streamable HTTP 传输
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### 本地 CLI (@verifik/mcp)

```bash
# 通过 npx 启动本地 stdio 传输
VERIFIK_API_TOKEN="YOUR_TOKEN" npx -y @verifik/mcp
```

- **完整 MCP 指南**：[AI 与 MCP 配置](/verifik-zh/ai/mcp/)
- **模块化代理技能**：[代理技能](/verifik-zh/ai/skills/) · [原始 `skill.md` ↗](/skill.md)
- **机器可读文档**：[`llms.txt` ↗](/llms.txt) · [`openapi.json` ↗](/openapi.json)
