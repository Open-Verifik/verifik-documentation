# Consultar o direito a white-label

> Verifique se a conta autenticada inclui a marca branca (white-label) do SmartReport ou se paga o adicional por relatório
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/get-branding-entitlement/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/branding-entitlement`

Verificação gratuita, somente leitura, que informa se ocultar a marca Verifik nos relatórios Verifik Default (system_dossier) está incluído no seu plano ou é cobrado por relatório real.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": {
    "included": false,
    "addonUsd": 1,
    "baseAddonUsd": 1,
    "isSandbox": false
  }
}
```

#### 401

```json
{
  "message": "Unauthorized"
}
```

## Campos da resposta

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `data.included` | `boolean` | `true` quando seu plano ativo inclui white-label (`$0.00 / report`). |
| `data.addonUsd` | `number` | Adicional efetivo por relatório real, em USD, quando `systemBranding.hideVerifikBranding` é `true` (`0` se incluído ou em Sandbox). |
| `data.baseAddonUsd` | `number` | Preço padrão do adicional white-label PAYG / Starter (`1.00` USD por relatório). |
| `data.isSandbox` | `boolean` | `true` quando a chamada é feita em modo Sandbox (prévias white-label e PDFs de exemplo custam sempre `$0.00`). |

## Regras de cobrança

- **Gratuito e somente leitura:** chamar este endpoint nunca desconta créditos.
- **Planos incluídos:** contas com um adicional `whiteLabel` ativo (`smartBasic`, `smartPlus`, `smartBusiness`, `smartEnterprise` e equivalentes anuais) podem definir `hideVerifikBranding: true` por **`$0.00 / report`**.
- **Contas Starter / PAYG:** manter a marca Verifik é gratuito (`$0.00`). Ativar `systemBranding.hideVerifikBranding: true` cobra **`+$1.00 USD / report` uma única vez**, na primeira geração de PDF, download, envio por e-mail ou link assinado real (`whiteLabelChargedAt`). Downloads e envios seguintes do mesmo relatório não são cobrados de novo.
- **Prévia e Sandbox:** sempre **`$0.00`**, mesmo com `hideVerifikBranding: true`.
