# Catálogo de App Features do Smart-Agent

> Guia completo do catálogo de App Features da Verifik: definições de endpoints, dependências dinâmicas de parâmetros, preços e modos de execução.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-features/

> **INFO: Motor do catálogo**
As App Features são os blocos básicos da plataforma Verifik. Cada endpoint de verificação (identidade, verificação de antecedentes, registros de veículos, verificação de empresas e biometria) é registrado como uma **App Feature**, que rege a validação de entradas, os preços e a renderização dinâmica da interface no **Smart-Agent** em [ai.verifik.co/postman](https://ai.verifik.co/postman).

No ecossistema da Verifik, uma **App Feature** define o contrato e o comportamento em tempo de execução de um serviço de verificação específico. Em vez de fixar no código dos aplicativos cliente as regras de validação, os formulários ou as definições de parâmetros, a Verifik expõe o catálogo de forma programática.

Clientes, integrações e a plataforma web Smart-Agent buscam as App Features dinamicamente para renderizar campos de formulário, validar payloads antes do envio, calcular custos em créditos e encaminhar requisições para os endpoints corretos.

---

## Estrutura do esquema AppFeature

Cada registro de App Feature contém metadados estruturais detalhados que determinam seu ciclo de vida, pipeline de execução e esquema de entrada:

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

### Campos principais do esquema

| Campo | Tipo | Descrição |
|---|---|---|
| `code` | `string` | Identificador alfanumérico único do recurso (por exemplo, `co_citizen`, `world_api_dea`, `mx_curp`). |
| `name` / `nameES` | `string` | Título legível em inglês e espanhol para exibição em catálogos e painéis. |
| `description` / `descriptionES` | `string` | Descrição completa do escopo da verificação e dos resultados esperados. |
| `country` | `string` | Código de país ISO 3166-1 alpha-2 (por exemplo, `CO`, `US`, `MX`, `BR`, `CL`) ou `ALL` para listas de observação internacionais. |
| `baseCategory` | `string` | Taxonomia de domínios: `identity`, `background-check`, `vehicle`, `business`, `financial`, `biometrics`. |
| `group` | `string` | Modo de execução: `apiRequest` (endpoint REST direto), `smartCheck` (serviço com interface interativa), `biometrics`. |
| `url` | `string` | Caminho relativo do endpoint de execução correspondente na API REST. |
| `price` / `smartCheckPrice` | `number` | Consumo de créditos por consulta bem-sucedida. |
| `feeType` | `string` | Modelo de cobrança (`fixed`, `hybrid`, `tiered`). |
| `dependencies` | `Array` | Definições estruturadas de parâmetros usadas para gerar formulários e validar entradas. |

---

## O sistema de dependências

O array `dependencies` permite que os clientes criem interfaces dinâmicas e autovalidadas sem escrever código específico para cada endpoint.

### Propriedades do objeto de dependência
- `name`: chave exata do parâmetro enviado no corpo da requisição ou na query string.
- `label` e `labelES`: rótulos localizados para exibição dos campos de entrada.
- `type`: tipo de dado (`string`, `number`, `boolean`, `date`, `file`, `select`).
- `required`: booleano que indica se o campo é obrigatório.
- `enum`: lista de opções escalares aceitas em campos de seleção/lista suspensa.
- `regex`: string de expressão regular para validação no cliente e no servidor.
- `requiredWhen`: regras de lógica condicional (por exemplo, o campo $Y$ só é obrigatório quando o campo $X$ tem o valor `"CE"`).
- `placeholder`: valor de exemplo exibido ao usuário.

---

## Geração dinâmica de interface no Smart-Agent

O Smart-Agent ([ai.verifik.co/chat](https://ai.verifik.co/chat)) usa o catálogo de App Features para oferecer fluxos de verificação sem código:

1. **Exploração do catálogo**: os usuários navegam pelos serviços por país, categoria e preço.
2. **Montagem do formulário**: quando um serviço é selecionado, a interface do Smart-Agent cria os campos dinamicamente com base no array `dependencies`, aplicando os validadores regex e as listas suspensas adequados.
3. **Geração de CSV do SmartBatch**: o esquema `dependencies` define automaticamente as colunas de cabeçalho esperadas e as restrições de validação ao preparar modelos CSV em massa.

---

## Consultar o catálogo de App Features via API

Você pode explorar programaticamente os recursos disponíveis, preços e parâmetros obrigatórios usando nossos endpoints públicos e autenticados.

### 1. Listar todos os recursos públicos
Obtenha o catálogo completo de recursos de verificação ativos:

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

### 2. Inspecionar uma App Feature específica
Obtenha as dependências exatas de um único código de serviço:

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/co_citizen" \
  -H "Accept: application/json"
```

### 3. Listar os recursos contratados pela sua organização
Obtenha a lista de recursos ativados para seu token de API, incluindo preços em créditos negociados:

```bash
curl -X GET "https://api.verifik.co/v2/app-features/my-list" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 4. Listar os países atendidos
Obtenha a lista de todos os países atualmente atendidos no catálogo:

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/countries" \
  -H "Accept: application/json"
```

---

## Chamar um endpoint a partir dos metadados do recurso

Depois de inspecionar a definição da App Feature, o aplicativo pode executar o serviço dinamicamente:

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

## Boas práticas

1. **Armazene em cache as respostas do catálogo**: as definições das App Features mudam com pouca frequência. Guarde as respostas em memória ou no Redis por até 1 hora para otimizar o desempenho.
2. **Aproveite as restrições regex**: use `dep.regex` nos formulários do cliente para dar um retorno instantâneo durante a digitação, antes de enviar requisições à API.
3. **Respeite os custos em créditos**: consulte `price` ou `smartCheckPrice` para avisar os usuários finais sobre o consumo de créditos antes da confirmação.
