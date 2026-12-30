# SmartReports 화면별 안내

> SmartBatch 워크스페이스, 단순 모드 팩, Verifik Default Studio, Custom PDF Builder, 크레딧이 들지 않는 미리보기를 그림과 함께 단계별로 안내합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/visual-walkthrough/

**Smart-Agent 포털**에서 SmartReport를 만들고, 디자인하고, 미리 보고, 전달하는 전체 과정을 안내합니다. 검증 항목 선택부터 인쇄용 PDF 내보내기까지 다룹니다. 이미지는 영어 화면입니다.

> **TIP: 샌드박스에서 안전하게 살펴보기**
템플릿을 디자인하거나 미리 볼 때는 상단 바의 전환 버튼을 **Sandbox**로 바꾸세요. 샌드박스 미리보기와 샘플 PDF는 가상 데이터를 사용하며 비용은 **`$0.00`**입니다. 실제 크레딧이 차감되지 않고 실제 개인정보도 조회되지 않습니다.

```mermaid
flowchart LR
    A["1. SmartBatch 워크스페이스\n(카드 / 표)"] --> B["2. 검증 항목 선택\n(단순 모드)"]
    B --> C{"3. 디자인 모드 선택"}
    C -->|"옵션 A(기본값)"| D["4. Verifik Default Studio\n(고정된 A4 보고서)"]
    C -->|"옵션 B(고급)"| E["5. Custom PDF Builder\n(자유 캔버스)"]
    D --> F["6. 미리보기($0.00)\n및 전달"]
    E --> F
```

---

## 1. SmartBatch 워크스페이스에서 플로 관리 및 필터링

**SmartReports → SmartBatch**(`/smart-batch/workspace`)를 열면 저장한 모든 구성과 보고서 템플릿을 한곳에서 볼 수 있습니다.

- **최근 업데이트 순:** 내 구성은 구성과 연결된 보고서 템플릿의 최근 업데이트를 기준으로 정렬되며, 복제하지 않은 시스템 프리셋보다 앞에 표시됩니다.
- **빠른 필터:** 이름, ID, 국가, 엔드포인트로 검색하고, 보고서 디자인 모드(**All** / **Verifik Default** / **PDF Builder**), 국가, 팀으로 필터링하세요.
- **Cards 또는 Table 보기:** 엔드포인트 칩과 보고서 썸네일이 보이는 카드와 간결한 운영용 표를 전환할 수 있습니다.

![검색, 모드 필터, 맨 앞에 정렬된 내 구성, 바로 쓸 수 있는 템플릿이 보이는 SmartBatch 워크스페이스의 Cards 보기](/img/smartreports/01-workspace-cards.png)

### Table 보기와 바로 쓸 수 있는 템플릿

도구 모음에서 **Table**을 클릭하면 상태, 디자인 모드, 엔드포인트 수, 팀, 최근 업데이트 날짜, 빠른 작업이 담긴 촘촘한 보기가 나타납니다. 복제하지 않은 **Ready-to-use templates**는 아래 별도 섹션에 표시되어 활성 플로가 깔끔하게 유지됩니다.

![바로 쓸 수 있는 템플릿 섹션이 아래에 분리된 SmartBatch 워크스페이스의 Table 보기](/img/smartreports/02-workspace-table.png)

---

## 2. 단순 모드에서 검증 항목 빠르게 선택

**+ Create Configuration**을 클릭하거나 `/smart-reports/builder`를 열어 몇 초 만에 검증 플로를 구성하세요:

- 용도별 프리셋에서 시작하세요(예: **HR / Employees**, **Landlords / Tenants**, **Compliance / AML**, **Quick ID Check**).
- 선택 사항인 규정 준수, PEP, 국제 감시 목록 블록을 개별 소스 단위까지 켜거나 끌 수 있습니다.
- 연결된 조회는 기본 신원 확인에서 검증된 신원 정보를 자동으로 가져오므로, 최종 사용자는 문서 유형과 번호만 입력하면 됩니다.

![용도별 프리셋과 선택형 규정 준수 블록이 보이는 SmartReports Builder 단순 모드](/img/smartreports/03-simple-mode-packs.png)

---

## 3. 디자인 모드 선택

보고서 레이아웃을 구성할 때 완전히 독립된 두 가지 디자인 모드 중에서 선택하세요:

| 옵션 | `renderMode` | 추천 대상 |
| --- | --- | --- |
| **옵션 A: Verifik Default** *(새 보고서의 기본값)* | `"system_dossier"` | 레이아웃과 페이지 구분이 깨지지 않는 일관된 인쇄용 A4 보고서. |
| **옵션 B: Custom PDF Builder** | `"builder"` | 끌어다 놓는 섹션, 차트, 워터마크, 서명을 갖춘 맞춤형 다중 페이지 디자인. |

![옵션 A Verifik Default와 옵션 B Custom PDF Builder 선택 카드](/img/smartreports/04-design-mode-chooser.png)

---

## 4. Verifik Default Studio에서 브랜딩과 언어 설정

**Verifik Default** 모드에서는 모든 PDF가 깔끔하게 인쇄되도록 A4 보고서 구조가 고정됩니다. 왼쪽 패널에서 다음을 설정하세요:

- **보고서 언어(`ES | EN`):** 보고서의 머리글, 섹션 제목, 필드 라벨, 상태 배지를 번역합니다.
- **브랜딩:** 로고를 업로드하고 회사 이름, 강조 색상(`#RRGGBB`), 연락처 이메일, WhatsApp/전화번호를 설정합니다.
- **Trust Score 요약:** Trust Score 헤더 블록을 켜거나 끕니다.
- **화이트라벨 청구 상태:** Verifik 로고 제거가 요금제에 포함되는지(`$0.00 / report`), Starter/PAYG 추가 기능을 사용하는지(`+$1.00 USD / report`, 실제 생성·다운로드·전송·서명 링크에서 한 번만 청구, 미리보기와 샌드박스는 항상 `$0.00`) 보여 줍니다.

![고정된 A4 보고서 미리보기, 언어 전환, 화이트라벨 브랜딩 설정이 보이는 Verifik Default Studio](/img/smartreports/05-verifik-default-studio.png)

---

## 5. Custom PDF Builder에서 자유롭게 레이아웃 편집

시각적으로 완전히 제어하고 싶으신가요? **Your lookups** 위의 모드 전환 버튼으로 **PDF Builder**로 바꾸세요. 블록을 끌고, 크기를 바꾸고, 꾸미고, 텍스트·도형·차트를 추가하고, 워터마크나 디지털 서명을 설정할 수 있으며, 언제든 **Verifik Default**로 돌아갈 수 있습니다.

![Your lookups 위에 모드 전환 버튼이 있는 Custom PDF Builder의 끌어다 놓기 캔버스](/img/smartreports/06-custom-pdf-builder.png)

---

## 6. 미리보기, 실행 및 전달

**Continue →**(또는 구성/템플릿 카드의 **Preview**)를 클릭해 **`$0.00`**로 A4 보고서를 확인하세요. 헤더 바에서 바로 `ES | EN`을 전환한 다음 **3 Deliver**로 이동해 PDF를 생성/다운로드하거나, 단기 서명 링크를 만들거나, 이메일로 보고서를 보내세요.

![전체 너비의 Verifik Default 보고서와 ES/EN 전환이 보이는 SmartReport 2단계 Preview](/img/smartreports/07-preview-and-deliver.png)

---

## 7. Report Templates에서 디자인 재사용

**Report Templates** 탭으로 이동해 재사용할 디자인을 관리하세요:

- **My Templates**는 내 맞춤 템플릿을 최근 업데이트 순으로 먼저 보여 주며, `⋮` 메뉴에서 ID 복사, 편집, 팀 지정, JSON 내보내기, 삭제를 할 수 있습니다.
- **System Presets**에서는 Verifik이 준비한 템플릿을 클릭 한 번으로 미리 보거나 복제할 수 있습니다.

![My Templates와 System Presets가 미리보기 썸네일과 함께 보이는 Report Templates 탭](/img/smartreports/08-templates-tab.png)

---

## 다음 단계

- [SmartReports 개요](/verifik-ko/smart-reports): 아키텍처, 가격표, 화이트라벨 청구 규칙, 점수 프로필.
- [브랜딩 권한 조회](/verifik-ko/smart-reports/get-branding-entitlement): 화이트라벨 사용 가능 여부를 코드로 확인합니다(`GET /v2/smart-report-templates/branding-entitlement`).
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide): UI 없이 백엔드에서 보고서와 배치를 실행합니다.
