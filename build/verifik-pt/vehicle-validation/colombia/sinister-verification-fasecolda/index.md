# Verificação de sinistros — Fasecolda

> Verifique o histórico de sinistros e reclamações de seguro veicular via Fasecolda.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/sinister-verification-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

Verifique o histórico de sinistros e reclamações de seguro veicular via Fasecolda.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa do veículo a consultar, sem espaços ou pontos. Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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
  "message": "missing plate"
}
```

Verifik's Fasecolda Claims Verification API helps you check the insurance claim history of vehicles in Colombia using official Fasecolda data. It's designed to streamline your vehicle verification processes, assess risk, and ensure you have complete information about a vehicle's insurance history.

We built this integration for businesses that need a fast, secure, and automated way to verify vehicle insurance claims and accident history.

## O que esta API valida?

Nossa API se conecta diretamente aos registros oficiais da Fasecolda para validar:

-   **Placa do veículo**: aceita placas de veículos colombianas.
-   **Insurance Claims History**: Returns comprehensive information about registered insurance claims associated with the vehicle.
-   **Detalhes do sinistro**: fornece o ID do sinistro, a data do acidente e o tipo de proteção de cada sinistro.

By verifying these details, you can assess a vehicle's insurance history and potential risks, significantly helping with vehicle valuation and risk assessment.

## Referência da API

### Notas

- "Sinister" no endpoint da API refere-se a sinistros ou acidentes na terminologia de seguros da Colômbia.
- "Pérdida Menor Cuantía" indica sinistros de pequeno valor.
- This service is essential for assessing a vehicle's insurance history and potential risks.
- Cada registro de sinistro inclui um ID único, a data do acidente e o tipo de proteção.

### Mais informações

As seções abaixo são documentação geral do produto (não fazem parte do contrato da API).

---

## Casos de uso comuns

-   **Compra de veículos**: verifique o histórico de sinistros antes de comprar um veículo usado.
-   **Subscrição de seguros**: avalie o risco do veículo e o histórico de seguro para a subscrição de apólices.
-   **Gestão de frotas**: consulte os sinistros dos veículos da sua frota.
-   **Avaliação de veículos**: use o histórico de sinistros para avaliar o estado e o valor do veículo.

## Fontes oficiais e confiabilidade

Conectamos diretamente às fontes oficiais da Fasecolda para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita observância dos padrões de segurança e regulatórios.

## Benefícios principais

-   **Risk Assessment**: Access complete insurance claim history to assess vehicle risk.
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
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Parâmetros de consulta: `plate`
