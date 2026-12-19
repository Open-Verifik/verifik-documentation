# Consultar permiso de marca blanca

> Verifica si la cuenta autenticada incluye marca blanca en SmartReports o si aplica el cargo adicional por reporte
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/get-branding-entitlement/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/branding-entitlement`

Consulta gratuita de solo lectura para saber si ocultar el logotipo de Verifik en reportes Verifik Default (system_dossier) está incluido en tu plan o tiene cargo por reporte en producción.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": {
    "included": false,
    "addonUsd": 1,
    "baseAddonUsd": 1,
    "isSandbox": false
  }
}
```

#### 401

```json
{
  "message": "Unauthorized"
}
```

## Campos de respuesta

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `data.included` | `boolean` | `true` cuando tu plan activo incluye marca blanca (`$0.00 / reporte`). |
| `data.addonUsd` | `number` | Cargo adicional efectivo por reporte en producción (USD) al usar `systemBranding.hideVerifikBranding: true` (`0` si está incluido o en Sandbox). |
| `data.baseAddonUsd` | `number` | Tarifa estándar de marca blanca para Starter / PAYG (`1.00` USD por reporte). |
| `data.isSandbox` | `boolean` | `true` en modo Sandbox (las vistas previas y muestras siempre cuestan `$0.00`). |

## Reglas de cobro

- **Gratuito y de solo lectura:** Esta consulta nunca descuenta créditos.
- **Planes incluidos:** Las cuentas con el complemento `whiteLabel` activo (`smartBasic`, `smartPlus`, `smartBusiness`, `smartEnterprise` y sus equivalentes anuales) pueden usar `hideVerifikBranding: true` por **`$0.00 / reporte`**.
- **Cuentas Starter / PAYG:** Mantener la marca de Verifik es gratis (`$0.00`). Activar `systemBranding.hideVerifikBranding: true` cobra **`+$1.00 USD / reporte` una sola vez** en la primera generación de PDF en vivo, descarga, envío por correo o enlace firmado (`whiteLabelChargedAt`). Descargas o envíos posteriores del mismo reporte no vuelven a cobrar.
- **Vista previa y Sandbox:** Siempre **`$0.00`**, incluso con `hideVerifikBranding: true`.
