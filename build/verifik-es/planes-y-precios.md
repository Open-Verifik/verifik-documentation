# Planes y Precios

> Planes globales unificados de suscripción de Verifik (Pago por uso, SmartBasic, SmartPlus, SmartBusiness, SmartEnterprise) para SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan y Vivacidad de Documentos.
> Canonical docs: https://docs.verifik.co/verifik-es/planes-y-precios/

Verifik opera bajo un modelo de **Suscripción Global Unificada**: un único plan de espacio de trabajo desbloquea descuentos escalonados por consulta en **todos los productos de Verifik**, eliminando los antiguos planes separados para SmartCheck, SmartEnroll, SmartAccess y SmartFleet.

---

## Niveles de Suscripción Global Unificada

| Plan | Mensual | Anual *(2 meses gratis)* | Cobertura de Productos Incluida | Ideal Para |
| --- | ---: | ---: | --- | --- |
| **Pago por uso (Pay-as-you-go)** | **$0 / mes** | — | Todas las APIs a tarifa de lista (recarga mínima: `$10`) | Prototipos, equipos de bajo volumen y pruebas |
| **SmartBasic** | **$129 / mes** | **$1,290 / año** | SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan, Vivacidad de Documentos | Aplicaciones en crecimiento y flujos iniciales KYC/KYB |
| **SmartPlus** | **$299 / mes** | **$2,990 / año** | Todos los productos con mayores descuentos por consulta y soporte prioritario | Fintechs, movilidad y marketplaces en expansión |
| **SmartBusiness** | **$649 / mes** | **$6,490 / año** | Todos los productos con tarifas de alto volumen y acompañamiento dedicado | Equipos empresariales de verificación masiva |
| **SmartEnterprise** | **$1,300 / mes** | **$13,000 / año** | Descuentos máximos por consulta (p. ej. `$0.04` por documento en Vivacidad de Documentos), SLAs a medida y cumplimiento | Entidades financieras reguladas y flotas globales |

> **INFO: Un Solo Plan para Toda la Plataforma**
Actualizar tu suscripción unificada reduce automáticamente tus tarifas unitarias en:
- **SmartCheck** — Más de 240 endpoints documentados de identidad, empresas (KYB), vehículos/tránsito y antecedentes en 51 países
- **SmartEnroll + HumanID** — Onboarding KYC/KYB hospedado y autoalojado con credenciales de conocimiento cero HumanID integradas
- **SmartAccess** — Autenticación sin contraseñas, passkeys, enlaces mágicos, MFA y sesiones OIDC. Las primeras **50,000 personas al mes son gratis en todos los planes** ([precios de SmartAccess](#smartaccess-pricing))
- **SmartFleet** — Reglas y alertas de monitoreo continuo de flotas y conductores
- **SmartScan (Scan Agent y Scan Prompt)** — OCR documental con IA e historial de validaciones
- **Vivacidad de Documentos** — Anti-spoofing documental de 4 pipelines (`$0.24` en Pago por uso hasta `$0.04` por documento en SmartEnterprise; Análisis Forense con IA incluido sin cargo extra)

---

## Ejemplo de Tarifas Unitarias: Vivacidad de Documentos

| Plan | Precio / Documento | 1 Pipeline | 2 Pipelines | 3 Pipelines | 4 Pipelines |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pago por uso** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

Las consultas a registros oficiales en SmartCheck comienzan desde **$0.05** por llamada (precio mediano de lista **$0.30**). Algunas fuentes especializadas mantienen tarifa fija entre niveles; verifica siempre el precio vigente para tu cuenta antes de ejecutar lotes masivos.

---

## Precios de SmartAccess {#smartaccess-pricing}

**Las primeras 50,000 personas que inician sesión cada mes son gratis en todos los planes, incluido Pago por uso.** Los inicios de sesión con passkey y con enlace mágico no tienen costo por inicio de sesión. Los códigos por correo, SMS y WhatsApp se pagan con tus créditos. Agrega **HumanID** cuando necesites probar que quien inicia sesión es una persona real y verificada, y paga por usuario activo o por verificación.

| Plan | Personas gratis / mes | Cada persona por encima de 50,000 | HumanID por usuario activo / mes | HumanID por verificación | Descuento en HumanID |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pago por uso** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25% menos) | `$0.19` | `$0.095` | 5% menos |
| **SmartPlus** | 50,000 | `$0.012` (40% menos) | `$0.17` | `$0.085` | 15% menos |
| **SmartBusiness** | 50,000 | `$0.009` (55% menos) | `$0.15` | `$0.075` | 25% menos |
| **SmartEnterprise** | 50,000 | `$0.005` (75% menos) | `$0.14` | `$0.07` | 30% menos |

- **Por usuario activo (recomendado):** un cobro por persona por mes calendario, con inicios de sesión con HumanID ilimitados ese mes.
- **Por verificación:** un cobro por cada inicio de sesión con HumanID exitoso.

Un usuario activo siempre cuesta lo mismo que dos verificaciones, así que **el cobro por usuario activo es más barato a partir del tercer inicio de sesión del mes, en todos los planes**.

> **TIP: Ejemplo**
1,000 personas que inician sesión con HumanID 8 veces al mes cuestan **$200** por usuario activo o **$800** por verificación en Pago por uso. En SmartBusiness el mismo mes cuesta **$150** por usuario activo.

Además, la cuota mensual de cada plan de pago regresa como créditos que puedes usar en cualquier producto de Verifik. Consulta [los precios de SmartAccess en detalle](/verifik-es/acceso-inteligente#pricing) para ver qué cuenta como una persona, el ajuste de proyecto `humanIdBilling` y las reglas de cobro.

---

## Consultar tu Plan Activo y Precios en Vivo

### Vía API REST
- **Listar planes unificados**: `GET https://api.verifik.co/v2/subscription-plans`
- **Consultar tu plan activo**: `GET https://api.verifik.co/v2/client-subscription-plans/current`
- **Ver costo por consulta en APIs elegibles**: Agrega `?includeCost=true` para recibir el detalle exacto de créditos cobrados.

### Vía Verifik MCP (Descubrimiento Gratuito)
Los agentes de IA conectados a `https://mcp.verifik.co/mcp` pueden inspeccionar tu plan y tarifas a costo **$0**:
- `verifik_account_status` — Devuelve tu nivel de suscripción activo, saldo de créditos y modo sandbox.
- `verifik_list_subscription_plans` / `verifik_get_my_subscription` — Lista los planes globales unificados y tus descuentos activos.
- `verifik_get_feature` — Devuelve la tarifa exacta en créditos de cualquier endpoint del catálogo según tu plan actual.

---

## Reglas de Facturación y Control de Costos

- **Modo Sandbox (`$0.00`)**: Prueba integraciones sin descontar créditos cuando tu cuenta o token opera en Modo Sandbox.
- **Sin cobro en validaciones no ejecutadas**: Rechazos previos (`400`, `409`, `413`, `422`) o indisponibilidad de la fuente (`503`) devuelven créditos automáticamente. Consulta la [Política de Facturación](/verifik-es/politica-de-facturacion).
- **Centros de Costo y Presupuestos**: Define topes por departamento o integración en [Centros de Costo de Smart-Agent](https://ai.verifik.co/settings/cost-centers).
- **Página comercial de precios**: Consulta las tarifas vigentes en [verifik.co/precios](https://verifik.co/precios/).

## Recursos Relacionados

- [Política de Facturación](/verifik-es/politica-de-facturacion) — Reglas detalladas de créditos, consulta dinámica y reembolsos
- [Precios y Confiabilidad de Vivacidad de Documentos](/verifik-es/resources/vivacidad-documentos/captura-precios-y-confiabilidad)
- [Guía de IA y MCP](/verifik-es/ai/mcp) — Descubrimiento gratuito de cuenta y tarifas para agentes de IA
