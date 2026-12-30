# Pérou — Assurance véhicule (SOAT)

> Assurance véhicule SOAT (v2/pe/vehiculo/soat).
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/peru/vehicle-insurance/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/soat`

Ce service fournit des informations sur le statut d'assurance d'un véhicule au Pérou. Il retourne le nom de la compagnie d'assurance, les dates de début et de fin de la police, le numéro de plaque, le numéro de police, le type d'usage, la classe du véhicule et le statut de la police.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Numéro de plaque à interroger, sans espaces ni points. Example: `ABC123`. |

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
    "plate": "ABC123",
    "soat": {
      "ConsultarSoatResult": {
        "NombreCompania": "Interseguro",
        "FechaInicio": "27/04/2022",
        "FechaFin": "27/04/2023",
        "Placa": "ABC123",
        "NúmeroPoliza": "000000000000000000001",
        "NombreUsovehiculo": "PARTICULAR",
        "NombreClasevehiculo": "AUTOMOVIL",
        "Estado": "VIGENTE",
        "CodigoUnicoPoliza": "0000000000000000000000008",
        "CodigoSBSAseguradora": "001",
        "FechaControlPolicial": "26/04/2022"
      }
    }
  },
  "signature": {
    "dateTime": "July 19, 2022 3:08 PM",
    "message": "Certified by Verifik.co"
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
  "message": "missing plate\n"
}
```

## Cas d'usage

- **Vérification SOAT** : validez le statut courant de l'assurance obligatoire d'accident.
- **Services d'assurance** : vérifiez les polices actives et leurs dates d'expiration.
- **Contrôle routier** : confirmez la conformité à l'assurance obligatoire.
- **Sociétés de transport** : vérifiez l'assurance des véhicules de la flotte.
- **Vérification de conformité** : confirmez la validité de la police.

## Fonctionnalités

- ✅ Recherche par numéro de plaque.
- ✅ Informations complètes de la police SOAT.
- ✅ Nom de la compagnie d'assurance.
- ✅ Dates de début et de fin de la police.
- ✅ Statut de la police (ACTIVE/INACTIVE).
- ✅ Code unique de police.
- ✅ Code SBS de l'assureur.
- ✅ Date du contrôle policier.
- ✅ Réponse certifiée par Verifik.co.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/soat
```

- Paramètres de requête : `plate`
