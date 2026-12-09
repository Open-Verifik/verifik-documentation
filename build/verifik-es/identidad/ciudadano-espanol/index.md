# Verificación de identidad en España

> Servicio de verificación de identidad para personas en España mediante el endpoint v2/es/cedula. Valida DNI o NIE frente a fuentes oficiales, comprueba coincidencia de nombre y fecha de caducidad del documento, y reduce fraude en onboarding, contratación y cumplimiento KYC/AML. Ideal para fintech, seguros, marketplaces y cualquier flujo donde necesites confirmar que el documento existe, está vigente y corresponde a la persona indicada.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/ciudadano-espanol/

La API de Verificación de Identidad de Verifik te ayuda a autenticar ciudadanos y residentes españoles usando datos oficiales del gobierno. Está diseñada para agilizar tus procesos de KYC (Conozca a su Cliente), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la verdadera identidad de usuarios, empleados o clientes.

**Qué recibes en la práctica:** una respuesta estructurada que te permite decidir si aceptas o rechazas el alta de un usuario en función de si el **tipo y número de documento**, el **nombre** y la **fecha de caducidad** son coherentes entre sí según la fuente consultada. No sustituye el asesoramiento legal de tu equipo de cumplimiento, pero sí reduce errores manuales y acelera el “sí o no” en tiempo real dentro de tu producto.

**Cuándo usarla:** apertura de cuentas, préstamos, alquileres de larga duración, altas laborales sensibles, marketplaces con verificación de vendedores, o cualquier flujo donde un documento falso o caducado suponga riesgo reputacional o financiero. La integración es por HTTPS y encaja en flujos totalmente automatizados (formularios web, apps móviles, backoffice interno).

**Qué debes tener claro antes de integrar:** necesitas el tipo de documento (`DNIES` o `NIE`), el número sin espacios y, según el documento, **`expirationDate`** (`DD/MM/YYYY`) o **`supportNumber`**. Los NIE que empiezan por `X`, `Y` o `Z` exigen `supportNumber` (`C` + 8 dígitos para el certificado de registro de la UE, `E` + 8 dígitos para el TIE); `DNIES` y el resto de NIE (como los iniciados por `M`) usan `expirationDate`. Sin ese dato de contraste la validación no puede completarse. Los tiempos de respuesta están pensados para UX en línea; revisa límites de tu plan y manejo de errores (documento no encontrado, parámetros incorrectos, etc.) en la sección de respuestas.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Nombre Completo y Número de Documento**: Soporta *Documento Nacional de Identidad* (DNI) y *Número de Identidad de Extranjero* (NIE).
-   **Coincidencia de Identidad**: Verifica que el nombre proporcionado coincida con el número de documento.
-   **Verificación de Fecha de Vencimiento**: Valida la fecha de vencimiento del documento.

Al verificar estos detalles, puedes tener la certeza de que la persona con la que tratas es real y posee un documento válido, reduciendo significativamente el riesgo de suplantación y fraude.

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/es/cedula
```

Validación de identidad para personas en España mediante consulta a fuentes oficiales. Envías **tipo de documento** (`DNIES` o `NIE`), **número** (sin espacios) y, según el documento, **`expirationDate`** (`DD/MM/YYYY`) o **`supportNumber`**. Los NIE que empiezan por `X`, `Y` o `Z` exigen el número de soporte (`C` + 8 dígitos en el certificado de registro de la UE, `E` + 8 dígitos en el TIE); la fecha por sí sola no se acepta. `DNIES` y el resto de NIE (como los iniciados por `M`) usan `expirationDate`. Sirve para **KYC**, reducción de fraude y cumplimiento en onboarding, contratación, seguros o marketplaces: sabrás si el documento existe, está vigente y corresponde a la persona indicada. Pensado para integración HTTPS en flujos totalmente automatizados; revisa códigos de error cuando el registro no exista o falten parámetros.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| `documentType` | string | Sí | Tipo de documento. Valores permitidos: `DNIES`, `NIE`. |
| `documentNumber` | string | Sí | Número de documento sin espacios. |
| `expirationDate` | string | Condicional | Fecha de validez en formato `DD/MM/YYYY`. Obligatoria para `DNIES` y para `NIE` que no empiezan por `X`, `Y` o `Z` (p. ej. NIE con `M`). No se acepta como único dato de contraste para NIE que empiezan por `X`, `Y` o `Z`. |
| `supportNumber` | string | Condicional | Obligatorio para `NIE` que empiezan por `X`, `Y` o `Z`. Formatos admitidos: `C` + 8 dígitos (certificado de registro de ciudadano de la UE) o `E` + 8 dígitos (tarjeta TIE). Si `C` o `E` van seguidos de 1 a 7 dígitos, se rellenan con ceros tras la letra; se ignoran espacios y guiones. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

// DNIES o NIE que no empieza por X, Y o Z (requiere expirationDate)
const { data } = await axios.get("https://api.verifik.co/v2/es/cedula", {
  params: { documentType: "DNIES", documentNumber: "123456789", expirationDate: "17/07/2024" },
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);

// NIE que empieza por X, Y o Z (requiere supportNumber: C + 8 dígitos o E + 8 dígitos)
// params: { documentType: "NIE", documentNumber: "X1234567L", supportNumber: "E25758657" }
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/es/cedula"
headers = {"Content-Type": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
# DNIES o NIE que no empieza por X, Y o Z (requiere expirationDate)
params = {"documentType": "DNIES", "documentNumber": "123456789", "expirationDate": "17/07/2024"}
r = requests.get(url, headers=headers, params=params)
print(r.json())

# NIE que empieza por X, Y o Z (requiere supportNumber: C + 8 dígitos o E + 8 dígitos)
# params = {"documentType": "NIE", "documentNumber": "X1234567L", "supportNumber": "E25758657"}
```

### Respuesta

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": ["Juan", "Pérez"]
  },
  "signature": {"message": "Certified by Verifik.co", "dateTime": "January 16, 2024 3:44 PM"},
  "id": "ES001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

```json
{
  "code": "InvalidParameter",
  "message": "supportNumber must be C or E followed by 8 digits (C + 8 digits for the EU registration certificate, E + 8 digits for the TIE)."
}
```

```json
{
  "code": "MissingParameter",
  "message": "expirationDate is required for DNIES"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIES, NIE]"
}
```

### Notas

- `expirationDate` debe seguir el formato `DD/MM/YYYY` y es obligatorio para `DNIES` y para `NIE` que no empiezan por `X`, `Y` o `Z` (como los NIE con `M`).
- Los `NIE` que empiezan por `X`, `Y` o `Z` exigen `supportNumber` (`C` + 8 dígitos para el certificado de registro de la UE, `E` + 8 dígitos para el TIE). Si falta o tiene formato inválido, se devuelve `409` sin cobro.

---

## Casos de Uso Comunes

-   **Fintech y Banca**: Verifica identidades al instante durante la apertura de cuentas o solicitudes de crédito.
-   **E-commerce y Delivery**: Autentica usuarios y repartidores antes de que se activen en tu plataforma.
-   **Recursos Humanos y Reclutamiento**: Valida documentos de candidatos como parte de tu proceso de contratación.
-   **Seguros y Salud**: Confirma identidades antes de emitir pólizas o proporcionar beneficios médicos.

## Fuentes Oficiales y Confiabilidad

Nos conectamos directamente con fuentes oficiales del gobierno español para asegurar que recibas información verificada y actualizada al minuto.
Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios Clave

-   **Cumplimiento Automatizado**: Agiliza tus verificaciones KYC para prevenir fraudes sin agregar fricción a tus usuarios.
-   **Resultados Instantáneos**: Procesa verificaciones en segundos, perfecto para onboarding digital en tiempo real.
-   **Datos Confiables**: Confía en datos obtenidos directamente de registros oficiales.
-   **Integración Sencilla**: Conéctate fácilmente vía nuestra API REST o usa nuestros SDKs compatibles.

## Cumplimiento y Seguridad

Priorizamos la seguridad de tus datos. Verifik usa encriptación avanzada (HTTPS/TLS 1.3) y estándares estrictos de gestión de privacidad para garantizar la confidencialidad.
Nuestro servicio está monitoreado 24/7 para disponibilidad y ofrece controles de acceso basados en roles para mantener seguro el acceso de tu equipo.

## Sobre Verifik

Verifik es una plataforma líder en verificación de identidad, cumplimiento y prevención de fraude en América Latina y Europa.
Nuestras APIs automatizan procesos de KYC, KYB, AML y validación biométrica, conectando empresas con fuentes oficiales de datos en Colombia, México, Perú, Chile, Uruguay, Argentina, Brasil, España y más allá.
