---
id: data-retention-overview
title: "数据保留与隐私 API"
sidebar_label: "数据保留与隐私 API"
description: "用于管理数据保留策略、删除权和自动清除流程的 API 接口"
slug: /resources/data-retention/data-retention-overview
---

### 概述

数据保留 API 可让您管理存储策略、配置符合 GDPR / Habeas Data 的生命周期，并对单条记录或整个项目执行手动删除请求。

### 可用接口

| 方法 | 端点 | 说明 |
| :--- | :--- | :--- |
| `GET` | [`/v2/data-retention/policy`](/verifik-zh/resources/data-retention/retrieve-data-retention-policy) | 获取账户或项目最终生效的数据保留策略 |
| `PUT` | [`/v2/client-settings/data`](/verifik-zh/resources/data-retention/update-client-retention-policy) | 更新整个账户的数据保留设置 |
| `PUT` | [`/v2/projects/:id/data-retention`](/verifik-zh/resources/data-retention/update-project-retention-policy) | 配置项目级保留覆盖设置 |
| `DELETE` | [`/v2/document-validations/:id/files`](/verifik-zh/resources/data-retention/delete-document-validation-files) | 删除已存储的证件图像，同时保留验证结果 |
| `DELETE` | [`/v2/app-registrations/:id/data`](/verifik-zh/resources/data-retention/delete-app-registration-data) | 删除权：永久删除注册者的所有图像和个人身份信息 |
| `POST` | [`/v2/data-retention/erase`](/verifik-zh/resources/data-retention/erase-data-bulk) | 触发跨项目的异步批量清除 |

有关保留模式、媒体类型和后台自动清除机制的详细说明，请参阅 [SmartEnroll 数据保留与隐私指南](/verifik-zh/smartenroll/data-retention)。
