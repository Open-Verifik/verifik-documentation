# O objeto Data Retention Policy

> O objeto Data Retention Policy define a duração do armazenamento, os modos e o comportamento de eliminação para cada tipo de mídia.

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/the-data-retention-policy-object/
### Visão geral

O objeto Data Retention Policy representa as regras de armazenamento aplicadas à sua conta, aos projetos ou a fluxos de projeto individuais. Ele determina se as imagens de KYC e os dados pessoais são mantidos indefinidamente, armazenados por um período específico ou excluídos imediatamente após a verificação.

### Atributos

#### `mode`
**Tipo:** String
**Valores:** `"store"` | `"ephemeral"` | `"none"`
**Padrão:** `"store"`

O modo de armazenamento principal da entidade. Quando especificado no nível superior, funciona como modo padrão para todos os subtipos.

#### `types`
**Tipo:** Object
**Obrigatório:** Sim

Regras de retenção detalhadas por tipo de mídia. Contém os seguintes subobjetos:

- **`types.documentImages`**: fotos da frente e do verso do documento.
- **`types.faceImages`**: fotos do rosto e selfies capturadas durante a validação biométrica.
- **`types.ocrExtraction`**: dados de texto extraídos do documento.
- **`types.documentLiveness`**: fotos de inclinação do documento e da checagem de vivacidade.

Cada subobjeto contém:
* `mode` (String): `"store"` | `"ephemeral"` | `"none"`
* `retentionHours` (Number ou null): por quantas horas manter a mídia armazenada. `null` ou omitido significa manter indefinidamente até o apagamento manual.

#### `webhookHoldHours`
**Tipo:** Number
**Padrão:** `24`
**Mínimo:** `24`
**Máximo:** `72`

Janela de segurança, em horas, durante a qual os dados no modo `ephemeral` ou `none` são mantidos para garantir que as notificações de webhook e novas tentativas sejam concluídas antes da exclusão.

#### `allowManualDelete`
**Tipo:** Boolean
**Padrão:** `true`

Indica se administradores e clientes de API autorizados podem chamar os endpoints de apagamento manual em registros individuais.

---

### Exemplo de objeto de política

```json
{
  "mode": "store",
  "types": {
    "documentImages": {
      "mode": "store",
      "retentionHours": 720
    },
    "faceImages": {
      "mode": "ephemeral",
      "retentionHours": null
    },
    "ocrExtraction": {
      "mode": "store",
      "retentionHours": null
    },
    "documentLiveness": {
      "mode": "none",
      "retentionHours": null
    }
  },
  "webhookHoldHours": 24,
  "allowManualDelete": true
}
```
