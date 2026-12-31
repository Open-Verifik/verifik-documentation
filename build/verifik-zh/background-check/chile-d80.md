# 智利 - 运输登记车辆（D80）

> 通过车牌在交通部（MTT）登记中核实智利出租车或 D80 车辆。运输车辆接口会返回 serviceType、vehicleStatus 和服务到期日。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/chile-d80/

智利的网约车平台会询问司机使用的是私家车、出租车还是 **D80** 车辆。出租车和 D80 车辆必须在交通和电信部（MTT）登记。

Verifik 使用[智利运输车辆](/verifik-zh/vehicle-validation/chile/transport-vehicle)接口按车牌核查该登记，您无需另购产品。

## 请求

```bash
curl -G "https://api.verifik.co/v2/cl/transport-vehicle" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "plate=BBCC12"
```

发送车牌时请勿包含空格、点或连字符。

## 响应中需检查的内容

| 字段               | 用途                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------ |
| `serviceType`       | 确认车辆登记的类别，例如 `TRANSPORTE URBANO DE PASAJEROS`，并与您的项目所接受的类别进行比较。 |
| `vehicleStatus`     | 仅接受状态为 `VIGENTE` 的车辆。                                            |
| `serviceExpiryDate` | 拒绝或标记在您下次审核之前到期的登记。                          |
| `serviceResponsibleName` | 与档案中的司机或车队所有者进行比较。                                   |
| `brand`, `model`, `plate` | 与司机申报的车辆进行核对。                                               |

如果车牌不在 MTT 登记中，则返回 `404`。这表示该车辆未登记用于客运，对于私家车来说这是预期结果。

所有字段和错误请参阅[完整参考](/verifik-zh/vehicle-validation/chile/transport-vehicle)。

## 相关内容

- [智利 - Certificado de Antecedentes](/verifik-zh/background-check/chile-antecedentes)
- [用量 API](/verifik-zh/resources/usage)，用于统计各国执行的核验次数
