# Smart-Agent App Features 目录

> Verifik App Features 目录、接口定义、动态参数依赖、定价和执行模式的完整指南。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-features/

> **INFO: 目录引擎**
App Features 是 Verifik 平台的基本构建单元。涵盖身份、背景调查、车辆登记、企业核验和生物识别的每个核验接口都注册为一个 **App Feature**，用于控制 [ai.verifik.co/postman](https://ai.verifik.co/postman) 上 **Smart-Agent** 中的输入验证、定价和动态界面渲染。

在 Verifik 生态系统中，**App Feature** 定义了特定核验服务的契约和运行时行为。Verifik 以编程方式提供目录，无需在客户端应用中硬编码验证规则、界面表单或参数定义。

客户端、集成系统和 Smart-Agent 网页平台会动态获取 App Features，用于渲染表单字段、在提交前验证载荷、计算额度成本，并将请求路由到正确的服务接口。

---

## AppFeature 模式结构

每条 App Feature 记录都包含丰富的结构化元数据，决定其生命周期、执行管道和输入模式：

```json
{
  "_id": "64e3f190bc1e92001a123456",
  "code": "co_citizen",
  "name": "Colombia - Citizen Identity Validation",
  "nameES": "Colombia - Validación de Cédula de Ciudadanía",
  "description": "Validates official identification credentials against national civil registries.",
  "descriptionES": "Valida documentos de identidad oficiales contra registros civiles nacionales.",
  "country": "CO",
  "baseCategory": "identity",
  "group": "smartCheck",
  "url": "v2/colombia/citizen",
  "price": 0.15,
  "smartCheckPrice": 0.15,
  "feeType": "fixed",
  "dependencies": [
    {
      "name": "documentType",
      "label": "Document Type",
      "labelES": "Tipo de Documento",
      "type": "string",
      "required": true,
      "enum": ["CC", "TI", "CE"],
      "default": "CC"
    },
    {
      "name": "documentNumber",
      "label": "Document Number",
      "labelES": "Número de Documento",
      "type": "string",
      "required": true,
      "regex": "^[0-9]{6,12}$",
      "placeholder": "e.g. 1234567890"
    }
  ]
}
```

### 核心模式字段

| 字段 | 类型 | 说明 |
|---|---|---|
| `code` | `string` | 功能的唯一字母数字标识符（例如 `co_citizen`、`world_api_dea`、`mx_curp`）。 |
| `name` / `nameES` | `string` | 用于在目录和控制台中显示的英文和西班牙文标题。 |
| `description` / `descriptionES` | `string` | 对核验范围和预期输出的完整描述。 |
| `country` | `string` | ISO 3166-1 alpha-2 国家代码（例如 `CO`、`US`、`MX`、`BR`、`CL`），国际监控名单则为 `ALL`。 |
| `baseCategory` | `string` | 领域分类：`identity`、`background-check`、`vehicle`、`business`、`financial`、`biometrics`。 |
| `group` | `string` | 执行模式：`apiRequest`（直接 REST 接口）、`smartCheck`（交互式 UI 服务）、`biometrics`。 |
| `url` | `string` | 对应 REST API 执行接口的相对路径。 |
| `price` / `smartCheckPrice` | `number` | 每次成功查询消耗的额度。 |
| `feeType` | `string` | 计费定价模式（`fixed`、`hybrid`、`tiered`）。 |
| `dependencies` | `Array` | 用于生成表单和验证输入的结构化参数定义。 |

---

## 依赖系统

`dependencies` 数组让客户端无需为每个接口编写自定义代码，即可构建可自我验证的动态界面。

### 依赖对象属性
- `name`：在请求体或查询字符串中传递的准确参数键。
- `label` 和 `labelES`：用于渲染输入字段的本地化标签。
- `type`：数据类型（`string`、`number`、`boolean`、`date`、`file`、`select`）。
- `required`：表示该字段是否必填的布尔值。
- `enum`：下拉/选择输入可接受的标量选项列表。
- `regex`：用于客户端和服务器端验证的正则表达式字符串。
- `requiredWhen`：条件逻辑规则（例如，仅当字段 $X$ 的值为 `"CE"` 时，字段 $Y$ 才必填）。
- `placeholder`：向用户显示的示例输入值。

---

## Smart-Agent 中的动态界面生成

Smart-Agent（[ai.verifik.co/chat](https://ai.verifik.co/chat)）使用 App Features 目录提供零代码核验工作流：

1. **浏览目录**：用户可按国家、类别和价格浏览服务。
2. **表单生成**：选择服务后，Smart-Agent 界面会根据 `dependencies` 数组动态构建输入项，并附加相应的正则验证器和下拉选择器。
3. **SmartBatch CSV 生成**：准备批量 CSV 模板时，`dependencies` 模式会自动定义预期的表头列和验证约束。

---

## 通过 API 查询 App Features 目录

您可以使用我们的公开接口和需认证的接口，以编程方式查看可用功能、定价和必填参数。

### 1. 列出所有公开功能
获取所有启用中的核验功能的完整目录：

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features?country=CO&category=identity" \
  -H "Accept: application/json"
```

#### Node.js

```javascript
const axios = require('axios');

async function fetchCatalog() {
  try {
    const response = await axios.get('https://api.verifik.co/v2/public/app-features', {
      params: { country: 'CO', category: 'identity' }
    });
    console.log(`Found ${response.data.data.length} services:`);
    response.data.data.forEach(feature => {
      console.log(`- [${feature.code}] ${feature.name} (${feature.url})`);
    });
  } catch (error) {
    console.error('Error fetching catalog:', error.message);
  }
}

fetchCatalog();
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/public/app-features"
params = {"country": "CO", "category": "identity"}

response = requests.get(url, params=params)
data = response.json()

for feature in data.get("data", []):
    print(f"- [{feature.get('code')}] {feature.get('name')} -> {feature.get('url')}")
```

### 2. 查看特定 App Feature
获取单个服务代码的准确依赖要求：

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/co_citizen" \
  -H "Accept: application/json"
```

### 3. 列出您的机构已订阅的功能
获取您的 API 令牌已启用的功能列表，包括协商的自定义额度定价：

```bash
curl -X GET "https://api.verifik.co/v2/app-features/my-list" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 4. 列出支持的国家
获取目录当前支持的所有国家列表：

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/countries" \
  -H "Accept: application/json"
```

---

## 根据功能元数据调用接口

应用查看 App Feature 定义后，即可动态执行该服务：

```javascript
const axios = require('axios');

async function executeDynamicFeature(featureCode, inputValues, userJwt) {
  // 1. Get feature metadata
  const metaRes = await axios.get(`https://api.verifik.co/v2/public/app-features/${featureCode}`);
  const feature = metaRes.data.data;

  // 2. Validate required dependencies
  for (const dep of feature.dependencies) {
    if (dep.required && !inputValues[dep.name]) {
      throw new Error(`Missing mandatory parameter: ${dep.name}`);
    }
  }

  // 3. Dispatch execution to target URL
  const executionRes = await axios.post(
    `https://api.verifik.co/${feature.url}`,
    inputValues,
    {
      headers: {
        'Authorization': `Bearer ${userJwt}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return executionRes.data;
}
```

---

## 最佳实践

1. **缓存目录响应**：App Feature 定义很少变化。请将响应缓存在内存或 Redis 中，最长 1 小时，以优化性能。
2. **利用正则约束**：在客户端表单中使用 `dep.regex`，在向 API 发送请求之前提供即时输入反馈。
3. **注意额度成本**：查看 `price` 或 `smartCheckPrice`，在确认前告知最终用户将消耗的额度。
