---
id: health
title: "医療（コロンビア）"
description: "コロンビアの RETHUS 医療専門職登録簿と社会保障加入状況の API。"
slug: /legal/health
---

# 医療

## コロンビア — API の対応範囲

- **[コロンビア — RETHUS（医療専門職登録簿）](/verifik-ja/legal/colombia-rethus)** — **書類の種類**（CC、CE、PPT）と**書類番号**を使う `GET /v2/co/cedula/rethus`。

- **[コロンビア — 健康・社会保障の加入状況](/verifik-ja/legal/verify-colombian-affiliations)** — **書類の種類**、**書類番号**、**発行日**（`DD/MM/YYYY`）を使う `GET /v2/co/afiliaciones`（EPS、ARL、年金、家族手当基金、退職金）。

## ユースケース

- **医療分野の確認**と**資格確認**（RETHUS）
- **雇用**と**福利厚生**のチェック（加入状況 / RUAF）
