# Valores do veículo por código — Fasecolda

> Valores e ficha técnica do veículo Fasecolda por código.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/vehicle-values-by-code-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/values-by-code`

Valores e ficha técnica do veículo Fasecolda por código.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `codeFasecolda` | `string` | Yes | — | Código Fasecolda que identifica o veículo e suas características. Example: `08032036`. |

### Example Query

```json
{
  "codeFasecolda": "08032036"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "absShow": "NO",
    "airbags": "0",
    "airconditioningShow": "SI",
    "axles": "2",
    "bcpp": "64200",
    "brakes": "DISCO/TAMBOR",
    "capacityLoad": "0",
    "capacityPassengers": "5",
    "category": "LIVIANO PASAJEROS",
    "class": "AUTOMOVIL",
    "country": "COL",
    "cylinderCapacity": "1598",
    "doors": "5",
    "electricChairs": "0",
    "electricGlasses": "0",
    "electricMirrors": "0",
    "explorersShow": "NO",
    "foodSystem": "NO APLICA",
    "fuel": "GASOLINA",
    "groupUpdate": "1",
    "homoloCode": "08001151",
    "importedShow": "NO",
    "line1": "SANDERO [FL]",
    "line2": "AUTHENTIQUE",
    "line3": "MT 1600CC 8V AA",
    "long": "4057",
    "marke": "RENAULT",
    "novelty": "A",
    "observation": "",
    "plate": "ABC123",
    "power": "90",
    "rearSuspension": "NO APLICA",
    "reverseCameraShow": "NO",
    "segmentCylinder": "L",
    "segmentSize": "B",
    "sensorsShow": "NO",
    "service": "PARTICULAR",
    "sunroofShow": "NO",
    "tachometer": "NO APLICA",
    "traction": "DELANTERA",
    "transmission": "4X2",
    "typeAddress": "HIDRÁULICA",
    "typeAirConditioning": "MANUAL",
    "typeBox": "MECANICA",
    "typeHeadlights": "HALOGENO",
    "typology": "HATCHBACK",
    "upholsteryLeatherShow": "NO",
    "valueModel": [
      {
        "modelo": "2016",
        "valor": 34500,
        "estado": "USADO",
        "modeloId": 47,
        "idEstado": 1
      },
      {
        "modelo": "2015",
        "valor": 32800,
        "estado": "USADO",
        "modeloId": 46,
        "idEstado": 1
      }
    ],
    "weight": "1108"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 12, 2023 7:38 PM"
  },
  "id": "mhlt7"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing codeFasecolda"
}
```

A API de valores de veículos Fasecolda por código da Verifik ajuda você a obter informações completas do veículo usando códigos Fasecolda. Ela foi projetada para agilizar seus processos de verificação de veículos, fornecer avaliações precisas e garantir que você tenha dados completos do veículo.

Criamos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de acessar informações e valores de veículos usando códigos Fasecolda.

## O que esta API valida?

Nossa API se conecta diretamente aos registros oficiais da Fasecolda para validar:

-   **Informações do veículo por código**: aceita códigos Fasecolda para identificar veículos e suas características.
-   **Dados completos do veículo**: retorna classe, marca, modelo, ano, valor estimado, capacidade de carga, tipo de combustível e outros atributos importantes do veículo.
-   **Valores do veículo**: fornece valores históricos para diferentes anos-modelo e condições.

Ao verificar esses dados, você acessa informações completas do veículo e avaliações precisas, o que ajuda muito em transações e avaliações de veículos.

## Referência da API

### Notas

- Os códigos Fasecolda são identificadores únicos de modelos e configurações de veículos.
- Este serviço fornece as mesmas informações detalhadas do serviço por placa.
- Os valores são em pesos colombianos (COP).
- O campo `bcpp` contém o preço comercial base do veículo.
- **`estado: "USADO"`**: valores para veículo usado.

---

## Casos de uso comuns

-   **Avaliação de veículos**: obtenha valores precisos para seguros, vendas ou avaliações.
-   **Consulta de informações de veículos**: acesse especificações e detalhes completos dos veículos.
-   **Gestão de frotas**: verifique as informações dos veículos para as operações da frota.
-   **Subscrição de seguros**: use os dados do veículo para avaliar apólices de seguro.

## Fontes oficiais e confiabilidade

Conectamos diretamente às fontes oficiais da Fasecolda para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita observância dos padrões de segurança e regulatórios.

## Benefícios principais

-   **Avaliações precisas**: acesse os valores e especificações oficiais de veículos da Fasecolda.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para consultas de veículos em tempo real.
-   **Dados confiáveis**: conte com dados obtidos diretamente dos registros oficiais da Fasecolda.
-   **Integração fácil**: conecte-se facilmente pela nossa API REST ou use nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de gestão de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24 horas por dia, 7 dias por semana, e oferece controle de acesso por função para manter seguro o acesso da sua equipe.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção de fraudes na América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML, validação de veículos e validação biométrica, conectando empresas a fontes oficiais de dados na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil e outros países.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-code
```

- Parâmetros de consulta: `codeFasecolda`
