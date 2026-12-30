# チリ - 運輸登録簿の車両（D80）

> チリのタクシーや D80 車両を、運輸省（MTT）の登録簿でナンバーから確認します。運輸車両エンドポイントから serviceType、vehicleStatus、サービスの有効期限を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/chile-d80/

チリの配車プラットフォームでは、ドライバーに自家用車、タクシー、**D80** 車両のどれを使用するかを尋ねます。タクシーと D80 車両は、運輸通信省（MTT）への登録が必要です。

Verifik は[チリの運輸車両](/verifik-ja/vehicle-validation/chile/transport-vehicle)エンドポイントを使い、ナンバーからその登録を確認します。別の製品は必要ありません。

## リクエスト

```bash
curl -G "https://api.verifik.co/v2/cl/transport-vehicle" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "plate=BBCC12"
```

ナンバーは、スペース、ピリオド、ハイフンなしで送信してください。

## レスポンスで確認する項目

| フィールド               | 用途                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------ |
| `serviceType`       | `TRANSPORTE URBANO DE PASAJEROS` など、車両が登録されているカテゴリを確認します。自社プログラムで受け付けるカテゴリと比較してください。 |
| `vehicleStatus`     | ステータスが `VIGENTE` の車両のみを受け付けます。                                            |
| `serviceExpiryDate` | 次回の審査より前に期限が切れる登録を却下、またはフラグ付けします。                          |
| `serviceResponsibleName` | 登録済みのドライバーまたはフリート所有者と比較します。                                   |
| `brand`, `model`, `plate` | ドライバーが申告した車両と照合します。                                               |

MTT の登録簿にないナンバーの場合は `404` が返されます。これは車両が旅客輸送用に登録されていないことを意味し、自家用車であれば想定どおりの結果です。

すべてのフィールドとエラーは[完全なリファレンス](/verifik-ja/vehicle-validation/chile/transport-vehicle)をご覧ください。

## 関連項目

- [チリ - Certificado de Antecedentes](/verifik-ja/background-check/chile-antecedentes)
- 国ごとの確認実行回数を集計する[使用状況 API](/verifik-ja/resources/usage)
