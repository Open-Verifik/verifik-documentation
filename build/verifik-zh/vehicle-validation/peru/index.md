# 秘鲁

> 秘鲁车辆与 SOAT 保险查询。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/peru/

完善的秘鲁车辆核验服务，可对接官方数据库与系统，提供车辆核验与保险信息查询。

## 可用服务

### 🚗 **车辆信息服务**
- **[车辆信息](/vehicle-validation/peru/vehicle-information)** —— 通过车牌获取秘鲁登记车辆的详细信息
- **[车辆信息 (v3)](/vehicle-validation/peru/vehicle-v3)** —— 通过车牌查询秘鲁车辆详情及技术规格尺寸（如有）
- **[车辆保险](/vehicle-validation/peru/vehicle-insurance)** —— 查询秘鲁车辆的保险状态与保单信息
- **[阿雷基帕 SETARE 出租车许可](/vehicle-validation/peru/setare-arequipa)** —— 核验车辆在秘鲁阿雷基帕是否持有有效的 SETARE 出租车运营许可
- **[车辆技术检验 (CITV)](/vehicle-validation/peru/inspeccion-tecnica)** —— 按车牌查询 MTC 技术检验证书
- **[车辆扣押令（利马 SAT）](/vehicle-validation/peru/captura-lima)** —— 查询车辆在利马省是否有 SAT 扣押令

## 服务详情

### 车辆信息
秘鲁车辆信息服务可基于车牌返回秘鲁登记车辆的详细数据。响应中包括车辆品牌、车型、年份、发动机与底盘序列号、座位数及用途类型等关键信息。

### 车辆保险
本服务可返回秘鲁车辆的保险状态信息。返回内容包括保险公司名称、保单起止日期、车辆牌号、保单号、用途类型、车辆类别及保单状态等。

## 功能特性

- ✅ **官方数据源**：接入秘鲁官方车辆数据库。
- ✅ **实时信息**：获取最新的车辆与保险数据。
- ✅ **多种服务**：同时支持车辆信息与保险核验。
- ✅ **参数简洁**：API 易用，必填字段少。
- ✅ **完整响应**：每次查询返回详尽信息。
- ✅ **认证结果**：所有响应均由 Verifik.co 认证。
