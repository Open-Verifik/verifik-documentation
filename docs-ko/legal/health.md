---
id: health
title: "의료(콜롬비아)"
description: "콜롬비아 RETHUS 보건 전문가 등록부 및 사회보장 가입 API."
slug: /legal/health
---

# 의료

## 콜롬비아 — API 지원 범위

- **[콜롬비아 — RETHUS(보건 전문가 등록부)](/verifik-ko/legal/colombia-rethus)** — **문서 유형**(CC, CE, PPT)과 **문서 번호**를 사용하는 `GET /v2/co/cedula/rethus`.

- **[콜롬비아 — 건강 및 사회보장 가입](/verifik-ko/legal/verify-colombian-affiliations)** — **문서 유형**, **문서 번호**, **발급일**(`DD/MM/YYYY`)을 사용하는 `GET /v2/co/afiliaciones`(EPS, ARL, 연금, 가족수당기금, 퇴직금).

## 사용 사례

- **보건 의료 확인** 및 **자격 확인**(RETHUS)
- **고용** 및 **복리후생** 점검(가입 정보 / RUAF)
