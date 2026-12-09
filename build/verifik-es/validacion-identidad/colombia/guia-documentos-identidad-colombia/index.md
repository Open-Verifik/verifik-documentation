# Colombia — Guía de documentos de identidad

> Guía clara sobre tipos de documento colombianos (CC, CE, PPT, PEP)—qué endpoint de Verifik usar, cómo formatear el número y longitudes típicas.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-identidad/colombia/guia-documentos-identidad-colombia/

Usa esta página cuando no estés seguro de **qué tipo de documento** tiene tu usuario o **qué endpoint de Verifik** debes llamar. Cada documento colombiano tiene un emisor distinto y una ruta de API diferente.

## Tabla de decisión rápida

| Si la persona tiene… | Nombre común | Endpoint Verifik | Campos requeridos | Longitud típica | Lo que acepta esta API |
| --- | --- | --- | --- | --- | --- |
| **CC** | *Cédula de Ciudadanía* | `GET/POST /v2/co/cedula` | `documentType=CC`, `documentNumber` | **3–10** dígitos (hoy común: **8** o **10** NUIP) | **5–10** dígitos |
| **CC** (código en reverso) | PDF417 en la cédula física | `POST /v2/co/cedula/barcode` | `backImage` (+ campos opcionales de contraste) | Mismo NUIP que CC | Imagen del reverso obligatoria |
| **PPT** (nombres / datos civiles) | *Permiso de Protección Temporal* | `GET/POST /v2/co/cedula` | `documentType=PPT`, `documentNumber` | Hasta **7** dígitos (algunos sistemas rellenan a 15) | **5–10** dígitos en esta ruta |
| **PPT** (estado migratorio) | Mismo permiso, Migración Colombia | `GET/POST /v2/co/foreigner-id/ppt` | `documentNumber`, `expeditionDate` | Hasta **7** dígitos | Texto obligatorio + fecha **`DD/MM/YYYY`** |
| **CE** | *Cédula de Extranjería* | `GET/POST /v2/co/foreigner-id/ce` | `documentNumber`, `expeditionDate` | Normalmente **6–7** dígitos | Texto obligatorio + fecha **`DD/MM/YYYY`** |
| **PEP** | *Permiso Especial de Permanencia* | `GET/POST /v2/co/foreigner-id/pep` | `documentNumber`, `expeditionDate` | **15** dígitos (fijo) | Texto obligatorio + fecha **`DD/MM/YYYY`** |
| **PA** | *Pasaporte* — **no es PPT** | `GET /v2/co/runt/conductor` | `documentType=PA`, `documentNumber`, **`primerApellido`** | Variable | No se acepta en `/v2/co/cedula` ni Procuraduría |

### Cómo ingresar el número

- Envía **solo dígitos** — sin puntos, espacios ni guiones (Verifik elimina caracteres no numéricos).
- **No** rellenes con ceros a la izquierda salvo que así figure en el documento físico o en tu sistema origen.
- Si recibes **409** de validación, revisa la longitud en `/v2/co/cedula` (**5–10**) o una **`expeditionDate`** faltante o incorrecta en rutas foreigner-id.

## Tipos de documento explicados

### CC — Cédula de Ciudadanía

Para personas **ciudadanas colombianas**. El número las identifica en la *Registraduría*.

- **Cédulas antiguas** (antes de ~2004): suelen tener **6–8 dígitos**.
- **NUIP actual** (desde ~2004): **10 dígitos**, normalmente desde `1.000.000.000`.
- **Cédulas históricas muy antiguas** pueden tener **3 dígitos**; la ruta `/v2/co/cedula` de Verifik exige **mínimo 5 dígitos**. Si solo tienes un número histórico más corto, contacta a soporte Verifik.

**Endpoint:** [Ciudadano colombiano](/verifik-es/validacion-identidad/colombia/ciudadano-colombiano) — `documentType=CC`.

### CE — Cédula de Extranjería

Para **extranjeros** con residencia legal en Colombia. Lo expide **Migración Colombia**, no el flujo de cédula de la *Registraduría*.

- Los números suelen tener **6 o 7 dígitos** (longitud variable).
- Debes enviar la **fecha de expedición** en formato **`DD/MM/YYYY`**.

**Endpoint:** [Colombia CE](/verifik-es/identidad/colombia-ce) — **no** uses `/v2/co/cedula`.

### PPT — Permiso de Protección Temporal

Para **nacionales venezolanos** bajo el régimen de protección temporal en Colombia.

- El número del permiso suele tener **hasta 7 dígitos**. Algunos portales (SENA, nómina, etc.) lo muestran **rellenado con ceros hasta 15 caracteres** — usa el formato que ya maneja tu integración.
- **Dos endpoints:**
  - **Consulta de nombre / identidad:** `/v2/co/cedula` con `documentType=PPT` (validación 5–10 dígitos).
  - **Estado migratorio (VIGENTE, vencimiento, etc.):** `/v2/co/foreigner-id/ppt` con **`expeditionDate`**.

**Endpoints:** [Ciudadano colombiano (PPT nombres)](/verifik-es/validacion-identidad/colombia/ciudadano-colombiano) · [PPT Migración](/verifik-es/identidad/colombia-ppt).

PPT **no** es pasaporte. En RUNT el PPT aparece como **`Y.`**. El pasaporte es **`PA`** (RUNT **`P.`**).

### PA — Pasaporte

Para personas identificadas con **pasaporte**, no con cédula colombiana ni permiso de protección temporal.

- `/v2/co/cedula` y Procuraduría **no** aceptan `PA`.
- Usa [licencia de conducir RUNT](/verifik-es/validacion-vehiculos/colombia/licencia-conducir-runt) con `documentType=PA` y **`primerApellido`** obligatorio.

### PEP — Permiso Especial de Permanencia

Para **nacionales venezolanos** con este **permiso migratorio** (distinto de “persona expuesta políticamente” en AML).

- El número tiene **siempre 15 dígitos**.
- Requiere **`expeditionDate`** en **`DD/MM/YYYY`**.

**Endpoint:** [Colombia PEP (migración)](/verifik-es/identidad/colombia-id-pep).

## Distinción importante de nombres

| Término | Significado | Producto Verifik |
| --- | --- | --- |
| **PEP** (documento) | *Permiso Especial de Permanencia* — permiso migratorio | `/v2/co/foreigner-id/pep` |
| **Personas expuestas políticamente (PEP)** | Cumplimiento AML | `/v2/co/politically-exposed-persons` (CC o NIT) — ver [PEP colombiano (AML)](/verifik-es/identity-validation/colombia/colombian-politically-exposed-persons) |
| **PA** | *Pasaporte*. En RUNT aparece como **`P.`** | `/v2/co/runt/conductor` (`primerApellido` obligatorio) |
| **PPT** | *Permiso por Protección Temporal* — **no es pasaporte**. En RUNT aparece como **`Y.`** | `/v2/co/cedula` o `/v2/co/foreigner-id/ppt` |

No envíes un **PEP** migratorio al endpoint AML de personas expuestas políticamente, ni al revés.

## Preguntas frecuentes

  ¿Debo usar CC o CE?

    **CC** si la persona es ciudadana colombiana (*Cédula de Ciudadanía*). **CE** si es extranjero residente (*Cédula de Extranjería*). Usan fuentes gubernamentales y endpoints de Verifik distintos.

  ¿Qué endpoint PPT debo usar?

    Usa <code>/v2/co/cedula</code> con <code>documentType=PPT</code> cuando necesites datos de identidad/nombre similares a una cédula. Usa <code>/v2/co/foreigner-id/ppt</code> cuando necesites el **estado migratorio** ante Migración Colombia — debes incluir <code>expeditionDate</code>.

  ¿Por qué mi CC falla con 409?

    En <code>/v2/co/cedula</code>, <code>documentNumber</code> debe tener **5–10 dígitos** tras la normalización. Números más cortos o formatos que dejen muy pocos dígitos se rechazan antes de consultar la fuente oficial.

## Páginas relacionadas

- [Ciudadano colombiano (CC / PPT nombres)](/verifik-es/validacion-identidad/colombia/ciudadano-colombiano)
- [Código de barras de cédula (PDF417)](/verifik-es/validacion-identidad/colombia/cedula-codigo-barras) — `POST /v2/co/cedula/barcode` desde el reverso
- [Colombia CE](/verifik-es/identidad/colombia-ce)
- [Colombia PPT (Migración)](/verifik-es/identidad/colombia-ppt)
- [Colombia PEP (permiso migratorio)](/verifik-es/identidad/colombia-id-pep)
