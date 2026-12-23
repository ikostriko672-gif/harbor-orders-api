# Warehouse filter

Use the warehouse filter to list only the orders packed in one warehouse.

## Request

`GET /v1/orders?warehouse=fra-1` with your `X-Api-Key` header.

## Response

The answer has the same shape as the unfiltered list. An unknown warehouse returns an empty `data` array.
