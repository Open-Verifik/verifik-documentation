# Validações de Telefone

> Envie e verifique OTPs de telefone via SMS ou WhatsApp — de forma independente ou dentro de um fluxo de projeto

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/phone-validations/
### O que é uma Validação de Telefone?

Uma **Validação de Telefone** é uma sessão de OTP para um número de telefone. A Verifik envia um código de uso único por **SMS** ou **WhatsApp**, e em seguida você confirma o código que o usuário informa.

Ciclo de vida típico:

1. **Enviar** — criar uma Validação de Telefone e entregar o OTP
2. **Verificar** — enviar o mesmo telefone + OTP para marcar a sessão como validada

Veja a lista completa de campos em [O Objeto Phone Validation](/verifik-pt/resources/the-phone-validation-object).

### Regras de tempo

| Regra | Padrão |
| --- | --- |
| OTP válido por | **10 minutos** (`expiresAt` na resposta de envio) |
| Intervalo para reenvio | **~2 minutos** entre envios para o mesmo telefone + gateway (`409` `otp_recently_sent`) |
| Ignorar intervalo | Criação manual com `"force": true` |

Sempre envie e exiba o **`countryCode`** junto com o **`phone`** nacional (ex.: `+57 3001234567`) para que os usuários saibam para qual destino a mensagem foi enviada.

---

### Escolha o caminho de integração

Escolha o caminho que corresponde à forma como você chama a API.

#### Caminho A — Independente / Smart Tools (sem projeto)

Use este caminho quando enviar OTPs a partir do seu backend ou de **Smart Tools → WhatsApp / SMS Messages**, sem um projeto Smart Enroll ou Smart Access.

| Etapa | Endpoint |
| --- | --- |
| 1. Enviar OTP | [`POST /v2/phone-validations/manual`](/verifik-pt/resources/create-a-manual-phone-validation) |
| 2. Verificar OTP | [`PUT /v2/phone-validations`](/verifik-pt/resources/validate-a-phone-validation) |

- Não exige `project` / `projectFlow`
- O `source` do registro é `"manual"`
- Cobrado com **créditos de comunicação medidos** após um envio bem-sucedido
- O `title` opcional (máx. 15 caracteres) define o nome da empresa no template de WhatsApp/SMS

```text
Your app                    Verifik API
────────                    ───────────
POST /manual  ───────────►  OTP sent (SMS / WhatsApp)
                            status: sent

PUT  /phone-validations ─►  OTP checked
  { phone, countryCode, otp }   status: validated
```

#### Caminho B — Projeto / App Registration (Smart Enroll & Access)

Use este caminho quando o OTP faz parte de um fluxo de cadastro ou login vinculado a um projeto.

| Etapa | Endpoint |
| --- | --- |
| 1. Enviar OTP | [`POST /v2/phone-validations/app-registration`](/verifik-pt/resources/phone-validations/create-an-app-registration-phone-validation) |
| 2. Verificar OTP | [`PUT /v2/phone-validations`](/verifik-pt/resources/validate-a-phone-validation) |

- Exige contexto de projeto / app registration
- O `source` do registro tem padrão `"flow"`
- A cobrança pode usar contadores do plano Smart Enroll / Smart Access, conforme o fluxo

---

### Índice de endpoints da API

| Ação | Método e caminho | Documentação |
| --- | --- | --- |
| Enviar OTP independente | `POST /v2/phone-validations/manual` | [Criar uma Validação de Telefone Manual](/verifik-pt/resources/create-a-manual-phone-validation) |
| Verificar OTP | `PUT /v2/phone-validations` | [Validar uma Validação de Telefone](/verifik-pt/resources/validate-a-phone-validation) |
| Enviar OTP no app registration | `POST /v2/phone-validations/app-registration` | [Criar uma Validação de Telefone de App Registration](/verifik-pt/resources/phone-validations/create-an-app-registration-phone-validation) |
| Listar | `GET /v2/phone-validations` | [Listar Todas as Validações de Telefone](/verifik-pt/resources/list-all-phone-validations) |
| Recuperar uma | `GET /v2/phone-validations/{id}` | [Recuperar uma Validação de Telefone](/verifik-pt/resources/retrieve-a-phone-validation) |
| Preços de SMS e WhatsApp | — | [Preços de SMS e WhatsApp](/verifik-pt/phone-validations/sms-and-whatsapp-prices) |

> **TIP: Autenticação**
Todos os endpoints exigem `Authorization: Bearer {YOUR_ACCESS_TOKEN}` e `Content-Type: application/json`.

---

### Valores de status

| Status | Significado |
| --- | --- |
| `sent` | O OTP foi entregue (ou aceito pelo provedor) |
| `validated` | O OTP do usuário coincidiu |
| `failed` | Expirado, rejeitado ou falha no envio |
| `new` | Criado, mas ainda não enviado com sucesso |

---

### Páginas relacionadas

- [O Objeto Phone Validation](/verifik-pt/resources/the-phone-validation-object)
- [Criar uma Validação de Telefone Manual](/verifik-pt/resources/create-a-manual-phone-validation)
- [Validar uma Validação de Telefone](/verifik-pt/resources/validate-a-phone-validation)
- [Preços de SMS e WhatsApp](/verifik-pt/phone-validations/sms-and-whatsapp-prices)
