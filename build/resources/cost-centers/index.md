# Cost Centers

> Tag API requests with a team, country, or business unit so usage and invoices can be split. Create cost centers, set defaults, and send the x-cost-center header.
> Canonical docs: https://docs.verifik.co/resources/cost-centers/

A cost center is a label for part of your business, such as a country operation or a team. Every request your account makes can carry one, and the [Usage API](/resources/usage) can group totals and CSV exports by it. Managing cost centers does not spend credits.

You can also manage them in the client panel under [Settings → Cost Centers](https://ai.verifik.co/settings/cost-centers).

## Link cost centers to your consumption {#link-cost-centers-to-your-consumption}

This applies to requests you make after you set it up. Requests already stored keep the cost center they had.

1. **Create the cost center.** In the client panel, open [Settings → Cost Centers](https://ai.verifik.co/settings/cost-centers) and add one, or call [`POST /v2/cost-centers`](/resources/create-a-cost-center). Keep the `code`, for example `SPAIN-OPS`.
2. **Choose how later calls get it.**
   - **On each call:** send the header `x-cost-center` with the code or the id.
   - **On every call that uses a token:** open [Settings → API Key](https://ai.verifik.co/settings/api-key), pick that project, and save a default. The same write is `PUT /v2/projects/{id}` with `{ "costCenter": "<id>" }`. Send `null` to clear it.
   - **By country:** keep exactly one active cost center for that ISO-2 code. A call to `/v2/es/...` then uses the Spain center, with no header.
3. **Make a normal data call.** When you send the header, it wins over the project default and the country rule.

```bash
curl "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "x-cost-center: SPAIN-OPS"
```

4. **Check the consumption.** In the panel, open [Settings → Usage Report](https://ai.verifik.co/settings/usage-report) and group or filter by cost center. The same split is `GET /v2/usage?groupBy=costCenter` on the [Usage API](/resources/usage). Requests with no cost center are the empty group.
5. **A later change does not rewrite older requests.** Updating the project default, or deactivating a center, only affects calls made after that. History already stamped stays as it was.

## How a request gets a cost center

Verifik checks these in order and uses the first match:

1. **The `x-cost-center` header.** Send the code or the id on any data API request. If the value doesn't match an active cost center on your account, the request fails with `400` before any credits are spent.
2. **The default on the token's project.** Set it with `PUT /v2/projects/{id}` and `{ "costCenter": "<id>" }` (send `null` to clear it). An id that isn't an active cost center on your account returns `409` with `invalid_cost_center`.
3. **The endpoint's country.** A request to `/v2/es/...` uses your cost center for `ES` when you have exactly one active cost center for that country.

When nothing matches, the request has no cost center and appears as `null` in usage reports.

```bash
curl "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "x-cost-center: SPAIN-OPS"
```

```json
{
	"code": "BadRequest",
	"message": "x-cost-center does not match an active cost center on this account"
}
```

## Endpoints

- [The cost center object](/resources/the-cost-center-object)
- [Create a cost center](/resources/create-a-cost-center)
- [Retrieve a cost center](/resources/retrieve-a-cost-center)
- [List cost centers](/resources/list-all-cost-centers)
- [Update a cost center](/resources/update-a-cost-center)
- [Deactivate a cost center](/resources/delete-a-cost-center)
