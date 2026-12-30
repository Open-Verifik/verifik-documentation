# 智利 - Certificado de Antecedentes

> 使用 folio 和验证码，通过 Registro Civil 核验智利司机或申请人的 Certificado de Antecedentes。使用 Registro Civil 证书接口。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/chile-antecedentes/

**Certificado de Antecedentes** 是智利 Registro Civil（SRCEI）签发的无犯罪记录证明。网约车和配送平台通常会要求司机在入驻时上传该证明。

Verifik 使用 [Registro Civil 证书核验](/verifik-zh/background-check/chile-certificate-verify)接口进行核验，您无需另购产品。

## 需要申请人提供的信息

| 字段              | 在证明上的位置 | 示例        |
| ------------------ | ----------------------------------- | -------------- |
| `folio`            | folio 编号，10 至 15 个字符   | `50070080804`  |
| `verificationCode` | Código Verificador                  | `2aacbb9a636a` |

## 请求

```bash
curl -G "https://api.verifik.co/v2/cl/registro-civil/certificado" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "folio=50070080804" \
  --data-urlencode "verificationCode=2aacbb9a636a"
```

响应会确认该证明由 Registro Civil 签发，并返回持有人的 `name`、`run` 和 `dateOfBirth`，各项定罪登记及其 `fines` 条目（例如 `No registra anotaciones`），以及以 `urlPDF` 和 `pdfBase64` 提供的官方 PDF。所有字段和错误请参阅[完整参考](/verifik-zh/background-check/chile-certificate-verify)。

## 开户审核

- **核对持有人。** 将 `details.run` 与申请人的身份证件进行比对。您可以通过[智利公民](/verifik-zh/identity/chile)确认 RUN。
- **检查签发日期。** 许多项目只接受最近 60 天内签发的证明。签发日期印在返回的 PDF 上。
- **审查登记内容。** `details.registers` 中的每个条目都会列出登记名称及其记录内容。请根据您的政策决定哪些条目会阻止准入。

仅凭 RUN 查询犯罪记录需要申请人的 ClaveÚnica，因此通过 Verifik 核验时应使用证明上的 folio。

## 相关内容

- [智利 - 运输登记车辆（D80）](/verifik-zh/background-check/chile-d80)
- [用量 API](/verifik-zh/resources/usage)，用于统计各国执行的核验次数
