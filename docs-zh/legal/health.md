---
id: health
title: "医疗健康（哥伦比亚）"
description: "哥伦比亚 RETHUS 卫生专业人员登记和社会保障参保 API。"
slug: /legal/health
---

# 医疗健康

## 哥伦比亚 — API 覆盖范围

- **[哥伦比亚 — RETHUS（卫生专业人员登记）](/verifik-zh/legal/colombia-rethus)** — `GET /v2/co/cedula/rethus`，使用**证件类型**（CC、CE、PPT）和**证件号码**。

- **[哥伦比亚 — 医疗与社会保障参保](/verifik-zh/legal/verify-colombian-affiliations)** — `GET /v2/co/afiliaciones`（EPS、ARL、养老金、家庭补偿基金、离职金），使用**证件类型**、**证件号码**和**签发日期**（`DD/MM/YYYY`）。

## 使用场景

- **医疗行业核验**与**资质认证**（RETHUS）
- **雇佣**与**福利**核查（参保信息 / RUAF）
