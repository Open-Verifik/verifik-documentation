# Bogotá — Pico y Placa

> Consulta em tempo real o Pico y Placa (restrição por final de placa) em Bogotá, Colômbia.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa/

### Endpoint

**GET** `https://api.verifik.co/v2/co/vehiculo/pico-y-placa`

Informação em tempo real sobre Pico y Placa para veículos registrados em Bogotá. A restrição usa o último dígito da placa. Exceções (deficiência ou outras autorizadas) podem aparecer na resposta quando aplicáveis à plate.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa sem espaços (formato de Bogotá). Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "placa": "ABC123",
    "causalExcepcion": "Discapacidad - Documento #: 12345678",
    "activoDesde": "16-06-2022 07:00:28 PM",
    "estado": "ACTIVO",
    "detalles": {
      "informaciónDeLaExcepcion": [
        "Tipo Excepción: Discapacidad",
        "Descripción: vehiculos de personas con discapacidad.Automotores que transporten o sean conducidos por personas con discapacidad permanente, cuya condición motora, sensorial o mental limite su movilidad, siempre y cuando cumplan las normas establecidas.",
        "Fecha Registro: 16-06-2022 05:25:29 PM"
      ],
      "observaciones": [
        "Información validada ante en RUNT. "
      ],
      "informaciónDeLaPersonaEnCondicionDeDiscapacidad": [
        "Nombres: MATEO VERIFIK",
        "No. Documento: 1112345678"
      ],
      "informaciónDelvehiculo": [
        "Placa: EHO820",
        "ACTIVO"
      ]
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 23, 2022 10:55 AM"
  }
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
  "message": "missing plate"
}
```

### Notas

- Apenas veículos registrados em **Bogotá**.
- A regra usa o **último dígito** da placa.
- **Autorizações especiais** (deficiência, emergência etc.) podem constar como exceção.
- **`ACTIVO`**: exemplo de exceção vigente.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/vehiculo/pico-y-placa
```

- Parâmetros de consulta: `plate`
