# Guía visual de SmartReports

> Guía ilustrada paso a paso del espacio SmartBatch, modo Simple, Verifik Default Studio, Custom PDF Builder y vistas previas sin costo.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/visual-walkthrough/

Sigue esta guía de principio a fin para crear, diseñar, previsualizar y entregar un SmartReport en el **Portal Smart-Agent**: desde la selección de consultas hasta la descarga del PDF listo para imprimir.

> **TIP: Prueba sin riesgo en Sandbox**
Activa el interruptor **Sandbox** en la barra superior mientras diseñas o previsualizas plantillas. Las vistas previas y muestras PDF usan datos simulados y cuestan **`$0.00`**: no se descuentan créditos reales ni se consultan datos personales.

```mermaid
flowchart LR
    A["1. Espacio SmartBatch\n(Tarjetas / Tabla)"] --> B["2. Elegir consultas\n(Modo Simple)"]
    B --> C{"3. Elegir modo de diseño"}
    C -->|"Opción A (Predeterminada)"| D["4. Verifik Default Studio\n(Dossier A4 bloqueado)"]
    C -->|"Opción B (Avanzada)"| E["5. Custom PDF Builder\n(Lienzo libre)"]
    D --> F["6. Vista previa ($0.00)\ny entrega"]
    E --> F
```

---

## 1. Gestiona y filtra flujos en el espacio SmartBatch

Abre **SmartReports → SmartBatch** (`/smart-batch/workspace`) para ver todas tus configuraciones y plantillas en un solo lugar.

- **Últimas actualizadas primero:** Tus configuraciones se ordenan por la modificación más reciente (tanto de la configuración como de su plantilla vinculada), por delante de los presets del sistema aún no clonados.
- **Filtros rápidos:** Busca por nombre, ID, país o endpoint; filtra por modo de diseño (**All** / **Verifik Default** / **PDF Builder**), país o equipo.
- **Vista de Tarjetas o Tabla:** Alterna entre tarjetas visuales (con endpoints y miniaturas) y una tabla compacta de operación.

![Espacio SmartBatch en vista de tarjetas con barra de búsqueda, filtros por modo y plantillas listas para usar](/img/smartreports/01-workspace-cards.png)

### Vista de tabla y plantillas listas para usar

Haz clic en **Table** para ver estado, modo de diseño, cantidad de endpoints, equipo, fecha de actualización y acciones rápidas. Las plantillas **Ready-to-use templates** sin clonar aparecen en su propia sección inferior.

![Espacio SmartBatch en vista de tabla con sección separada de plantillas listas para usar](/img/smartreports/02-workspace-table.png)

---

## 2. Selecciona consultas en modo Simple

Haz clic en **+ Create Configuration** (o abre `/smart-reports/builder`) para armar tu flujo en segundos:

- Empieza desde un preset por caso de uso (**HR / Employees**, **Landlords / Tenants**, **Compliance / AML** o **Quick ID Check**).
- Activa o desactiva bloques opcionales de cumplimiento, PEP o listas internacionales hasta nivel de fuente individual.
- Las consultas encadenadas reutilizan automáticamente los datos validados del documento para que solo ingreses tipo y número de documento.

![SmartReports Builder en modo Simple con presets por objetivo y bloques opcionales](/img/smartreports/03-simple-mode-packs.png)

---

## 3. Elige un modo de diseño

Al configurar el diseño del reporte puedes elegir entre dos modos totalmente independientes:

| Opción | `renderMode` | Ideal para |
| --- | --- | --- |
| **Opción A — Verifik Default** *(predeterminada para nuevos reportes)* | `"system_dossier"` | Dossiers A4 consistentes y listos para imprimir sin desbordes de página. |
| **Opción B — Custom PDF Builder** | `"builder"` | Diseños personalizados con editor arrastrar y soltar, gráficos, marcas de agua y firmas. |

![Tarjetas de selección entre Opción A Verifik Default y Opción B Custom PDF Builder](/img/smartreports/04-design-mode-chooser.png)

---

## 4. Personaliza marca e idioma en Verifik Default Studio

En modo **Verifik Default**, la estructura A4 permanece bloqueada para que cada PDF mantenga una paginación impecable. En el panel izquierdo puedes personalizar:

- **Idioma del reporte (`ES | EN`):** Traduce encabezados, secciones, etiquetas y estados dentro del dossier.
- **Marca propia:** Sube tu logotipo, configura razón social, color de acento (`#RRGGBB`), correo y WhatsApp/teléfono.
- **Resumen Trust Score:** Muestra u oculta el bloque superior de puntaje.
- **Estado de marca blanca:** Indica si ocultar el logo de Verifik está incluido en tu plan (`$0.00 / reporte`) o si aplica el complemento Starter/PAYG (`+$1.00 USD / reporte`, cobro único al generar/descargar/enviar/crear enlace firmado en vivo; siempre `$0.00` en Vista previa y Sandbox).

![Verifik Default Studio con vista previa A4 bloqueada, selector de idioma y controles de marca blanca](/img/smartreports/05-verifik-default-studio.png)

---

## 5. Edita diseños libres en Custom PDF Builder

¿Necesitas control total sobre el diseño? Cambia a **PDF Builder** desde el interruptor situado sobre **Your lookups**. Arrastra, redimensiona y estiliza bloques, añade gráficos, marcas de agua o firmas digitales, y vuelve a **Verifik Default** cuando quieras.

![Editor Custom PDF Builder con selector de modo sobre Your lookups](/img/smartreports/06-custom-pdf-builder.png)

---

## 6. Previsualiza, ejecuta y entrega

Haz clic en **Continue →** (o **Preview** en cualquier configuración o plantilla) para revisar el dossier A4 renderizado por **`$0.00`**. Cambia entre `ES | EN` directamente desde la barra superior y continúa al paso **3 Deliver** para generar/descargar el PDF, crear un enlace firmado o enviarlo por correo.

![Paso 2 Preview de SmartReport mostrando el dossier Verifik Default completo y selector ES/EN](/img/smartreports/07-preview-and-deliver.png)

---

## 7. Reutiliza diseños desde Report Templates

Cambia a la pestaña **Report Templates** para gestionar tus diseños reutilizables:

- **My Templates** muestra tus plantillas personalizadas ordenadas por actualización reciente, con menú `⋮` para copiar ID, editar, asignar equipo, exportar JSON o eliminar.
- **System Presets** permite previsualizar o clonar en un clic las plantillas base de Verifik.

![Pestaña Report Templates con My Templates y System Presets con miniaturas](/img/smartreports/08-templates-tab.png)

---

## Siguientes pasos

- [Descripción general de SmartReports](/verifik-es/smart-reports) — Arquitectura, precios, reglas de marca blanca y perfiles de puntuación.
- [Consultar permiso de marca blanca](/verifik-es/smart-reports/get-branding-entitlement) — Verifica elegibilidad de marca blanca por API (`GET /v2/smart-report-templates/branding-entitlement`).
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide) — Ejecuta reportes y lotes desde tu backend sin interfaz.
