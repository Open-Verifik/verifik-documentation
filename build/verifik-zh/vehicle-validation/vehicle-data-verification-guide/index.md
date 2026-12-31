# 车辆核验 API 指南

> 了解如何使用 Verifik 的车辆核验 API 核实车辆信息。通过一次集成即可获取登记记录、所有权、保险和车辆数据。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/vehicle-data-verification-guide/

车辆登记文件，也称车牌或“patente”，是合法识别车辆的主要方式。它们提供有关汽车或摩托车的所有权、历史、技术规格、法律报告和行政状态的信息。

借助 Verifik，贵公司可以通过自动分析、访问官方来源（视国家而定）以及专为 KYC 流程、物流、保险和出行设计的反欺诈技术，在数秒内查询并验证车辆登记文件。

## 什么是车辆登记？

车辆登记号是由各国交通主管部门分配的唯一代码。其作用是：i) 正式识别车辆，ii) 将其与所有人或实体关联，iii) 记录其法律和技术状态，iv) 便于行政和交通管理。

根据国家不同，登记号可能包括：

- 字母数字组合
- 地区代码
- 出租车、公共交通、外交车辆、租赁车辆等的特殊格式
- 临时或公务车牌
- 按用途或类别区分的颜色

## 通过登记号可以查到哪些信息？

通过车牌可以获取以下关键数据：

- 当前所有人姓名
- 历任所有人
- 品牌、型号、颜色和特征
- 登记状态
- 强制保险状态
- 技术检验或车辆年检
- 被盗报告或找回记录
- 抵押或限制
- 车辆历史

这些信息可能因国家和官方数据可用性而异。

## 各国的车辆登记制度

每个国家都有自己的制度，代码、颜色和结构各不相同。Verifik 能够解读：

- 地区格式
- 车牌历史变更
- 新旧车牌之间的差异
- 特殊类别
- 可视防伪特征

因此，无论车辆来自哪里，都能进行准确验证。

![车辆术语指南](/img/vehicle-terminology-guide.png)

## Verifik 可以验证哪些车辆登记？

Verifik 支持核验 11 个国家的官方车辆登记，包括阿根廷、玻利维亚、巴西、智利、哥伦比亚、哥斯达黎加、厄瓜多尔、墨西哥、巴拉圭、秘鲁和美国。

**各国车牌：**

- [哥伦比亚车牌号](https://verifik.co/en/verify-vehicle-license-plate-colombia/)
- [秘鲁车牌号](https://verifik.co/en/verify-vehicle-license-plate-peru/)
- [墨西哥车牌号](https://verifik.co/en/verify-vehicle-license-plate-mexico/)
- [阿根廷车牌号](https://verifik.co/en/verify-vehicle-license-plate-argentina/)
- [智利车牌号](https://verifik.co/en/verify-vehicle-license-plate-chile/)
- [美国车牌号](https://verifik.co/consulta-placa-vehicular-eeuu/)
- [巴西车牌号](https://verifik.co/consultar-placa-vehicular-brasil/)

## 我们如何实现

    How does Verifik validate vehicle registrations?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="22" r="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="31" y1="31" x2="40" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Consult with official sources</h3>
        According to the country, access authorized vehicle registries to determine legal status and history.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="14" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M12 38 Q12 28 24 28 Q36 28 36 38" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <line x1="40" y1="10" x2="40" y2="20" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="35" y1="15" x2="45" y2="15" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Real time data</h3>
        Get information in seconds to make immediate decisions.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="20" y1="22" x2="28" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="28" y1="22" x2="20" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fraud detection</h3>
        Identifies reports of theft, duplicates, or license plates with inconsistencies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="18,16 10,24 18,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="30,16 38,24 30,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="26" y1="12" x2="22" y2="36" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Query via API or Web app</h3>
        Integrate Verifik into your platform's workflow in just a few hours.

## 行业

    Who needs to verify license plates?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M19 24 L23 28 L31 18" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance companies</h3>
        Check background information before issuing policies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="22" width="22" height="14" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M28 26 L36 26 L42 30 L42 36 L28 36 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="14" cy="38" r="3.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="34" cy="38" r="3.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="10" y1="28" x2="22" y2="28" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fleets and logistics</h3>
        Control the actual registration of your vehicles and drivers.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="6" width="20" height="34" rx="3" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="24" cy="36" r="1.5" fill="#1976d2"/>
            <rect x="18" y="14" width="12" height="10" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <line x1="22" y1="22" x2="26" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Mobility applications</h3>
        Verify that the vehicle matches the license plate reported by the driver.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="8" width="24" height="32" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="16" y1="16" x2="28" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="20" x2="28" y2="20" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="24" x2="24" y2="24" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <path d="M16 32 L20 32 L20 36 L24 36 L24 32 L28 32" stroke="#1976d2" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Renting and leasing</h3>
        Avoid risks in vehicle contracting or delivery.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 20 L24 10 L38 20 L38 38 L10 38 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="18" y="26" width="12" height="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="24" y1="26" x2="24" y2="38" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Buy and Sell / Dealers</h3>
        Check history to prevent fraud and protect the buyer.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="24,6 40,16 40,20 8,20 8,16" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="10" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="22" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="34" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="6" y1="40" x2="42" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Public entities</h3>
        Inspection, surveillance and operational control processes.

## 为您的企业带来的好处

- 减少车辆欺诈
- 经过核实的可靠查询
- 法规合规
- 减少人工验证
- 更快的流程
- 运营与法律保障
- 与内部系统集成
- 非常适合高容量查询

## 使用 Verifik 查询并验证车辆登记

借助可靠数据加速流程、降低风险，并做出更稳妥的决策。

👉 [**预约演示**](https://verifik.co/agendar-sesion/)
