# Check List

> Guarda una mezcla de verificaciones de personas, vehículos y empresas en Smart-Agent, prueba una o envíala como SmartBatch
> Canonical docs: https://docs.verifik.co/verifik-es/check-list/

Operas en uno o más países y vuelves a elegir los mismos servicios de SmartCheck. **Guarda esa mezcla como una Check List.** Prueba un servicio de la lista o envíala a SmartBatch.

Abre **Check List** en Smart-Agent en [ai.verifik.co/check-list](https://ai.verifik.co/check-list). Guardar la lista es gratis. Ejecutar un servicio gasta créditos como cualquier otra llamada a la API.

![Flujo de Check List: elige países, agrega personas vehículos y empresas, prueba un servicio o crea un SmartBatch](/img/check-list/check-list-flow-es.png)

Guardar la lista es gratis. Ejecutar un servicio gasta créditos como cualquier otra llamada a la API.

## Qué puedes hacer

        <h3>Elige países</h3>

        Elige dónde operas al crear la lista. El catálogo muestra servicios de esos países.

        <h3>Personas, vehículos, empresas</h3>

        Agrega identidad, placas, registros mercantiles y más. Filtra el catálogo por dominio.

        <h3>Prueba un servicio</h3>

        Abre un servicio, llena los campos y ejecútalo. Los créditos se cobran en esa llamada, no al guardar la lista.

        <h3>Crea un SmartBatch</h3>

        Pasa los servicios guardados a SmartBatch para un archivo o una cola. Si la lista tiene varios países, elige uno primero.

---

## En Smart-Agent

Inicia sesión con tu cuenta de cliente Verifik. Check List guarda las listas en esa cuenta, no en un proyecto SmartEnroll.

### 1. Tus listas

El panel muestra cuántas listas tienes, cuántos países cubren y cuántos servicios guardaste. Abre una tarjeta para editar, o crea una nueva.

![Panel de Check List con estadísticas y listas guardadas](/img/check-list/dashboard.png)

Si aún no tienes listas, empieza por un país.

> **TIP**
Después de crear una lista vuelves a este panel. Abre la tarjeta nueva para agregar servicios.

---

### 2. Crear una checklist

Elige uno o más países y ponle un nombre (por ejemplo **KYC Colombia** o **Fleet Chile**).

![Crear una checklist: países y un nombre](/img/check-list/create.png)

Los países se fijan al crear la lista. No los cambias después en el espacio de trabajo.

---

### 3. Agregar servicios

Abre la lista. Los servicios guardados van arriba. Abajo, busca en el catálogo y filtra por **Personas**, **Vehículos** o **Empresas**. Las verificaciones internacionales de antecedentes quedan al final.

![Espacio de trabajo de Check List con servicios y catálogo](/img/check-list/workspace.png)

Usa **Seleccionar** para agregar. Usa **Abrir** para probarlo. Borrador y Activa son etiquetas para organizar — ambas funcionan igual.

---

### 4. Probar un servicio

Abre un servicio. El panel tiene **Acerca de**, **Petición** y **Resultado**. Llena los campos y pulsa **Ejecutar**.

![Panel para ejecutar un servicio](/img/check-list/run-check.png)

El resultado es la misma respuesta de esa API del catálogo. El saldo de créditos se actualiza después de la llamada.

---

### 5. Enviar un SmartBatch

Cuando quieras un archivo o una cola con los mismos servicios, pulsa **Crear SmartBatch**. SmartBatch usa **un país**. Si la lista tiene más de uno, elige con cuál empezar.

![Elige un país antes de crear un SmartBatch](/img/check-list/smartbatch-handoff.png)

SmartBatch se abre con ese país, el nombre de la lista y los servicios seleccionados. Sigue en el asistente de [SmartBatch](/verifik-es/smart-batch).

---

## Qué no es Check List

| Evita pensar | Realidad |
| --- | --- |
| Un motor de lotes | Check List **guarda** la mezcla. [SmartBatch](/verifik-es/smart-batch) corre el archivo o la cola. |
| KYC hospedado | [SmartEnroll](/verifik-es/smartenroll) es otro producto. |
| Un registro nuevo cada vez que pruebas | Ejecutar llama la API de catálogo de ese servicio. |

---

## Relacionado

- [Guía de API de Check List](/verifik-es/check-list/guia-api) — guardar y cargar listas desde tu backend
- [SmartCheck](/verifik-es/verificacion-inteligente) — catálogo de APIs de identidad y datos
- [SmartBatch](/verifik-es/smart-batch) — corre la mezcla como archivo o cola
