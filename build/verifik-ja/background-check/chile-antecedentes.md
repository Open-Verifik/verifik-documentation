# チリ - Certificado de Antecedentes

> チリのドライバーや応募者の Certificado de Antecedentes を、folio と検証コードを使って Registro Civil で確認します。Registro Civil の証明書エンドポイントを使用します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/chile-antecedentes/

**Certificado de Antecedentes** は、チリの Registro Civil（SRCEI）が発行する犯罪経歴証明書です。配車サービスや配送のプラットフォームでは通常、オンボーディング時にドライバーへアップロードを求めます。

Verifik は[Registro Civil の証明書検証](/verifik-ja/background-check/chile-certificate-verify)エンドポイントでこれを確認します。別の製品は必要ありません。

## 応募者から必要な情報

| フィールド              | 証明書上の記載場所 | 例        |
| ------------------ | ----------------------------------- | -------------- |
| `folio`            | folio 番号、10～15 文字   | `50070080804`  |
| `verificationCode` | Código Verificador                  | `2aacbb9a636a` |

## リクエスト

```bash
curl -G "https://api.verifik.co/v2/cl/registro-civil/certificado" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "folio=50070080804" \
  --data-urlencode "verificationCode=2aacbb9a636a"
```

レスポンスにより、Registro Civil がその証明書を発行したことを確認できます。所持者の `name`、`run`、`dateOfBirth`、各有罪判決登録簿とその `fines` エントリ（例: `No registra anotaciones`）、公式 PDF（`urlPDF` と `pdfBase64`）が返されます。すべてのフィールドとエラーは[完全なリファレンス](/verifik-ja/background-check/chile-certificate-verify)をご覧ください。

## オンボーディング時の確認

- **所持者を照合する。** `details.run` を応募者の身分証と比較します。RUN は[チリ国民](/verifik-ja/identity/chile)で確認できます。
- **発行日を確認する。** 多くのプログラムでは、過去 60 日以内に発行された証明書のみを受け付けます。発行日は返された PDF に印字されています。
- **登録簿を確認する。** `details.registers` の各エントリには、登録簿の名前と記録内容が示されます。自社のポリシーに基づき、どのエントリでオンボーディングを止めるかを決めてください。

RUN だけで犯罪歴を照会するには応募者の ClaveÚnica が必要です。そのため、Verifik では証明書の folio を使って確認します。

## 関連項目

- [チリ - 運輸登録簿の車両（D80）](/verifik-ja/background-check/chile-d80)
- 国ごとの確認実行回数を集計する[使用状況 API](/verifik-ja/resources/usage)
