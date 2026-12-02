/**
 * @fileoverview Standalone Zero-Backend Storefront helpers for
 * `@getlikha/likha-plugin-store` (v0.1.0).
 */
// Likha Web — Copyright (c) 2026 Likha / Asensado. AGPL-3.0-only.

export const PLUGIN_MANIFEST = {
  id: 'store-connector',
  name: 'Zero-Backend Storefront & Cart',
  version: '0.1.0',
  category: 'site-feature',
  repoUrl: 'https://github.com/GetLikha/likha-plugin-store',
}

/** Builds strictly sequential 1-based PayPal multi-item cart POST fields. */
export function buildPayPalCartPayload(business, currency, items, sandbox = false) {
  if (!business) throw new Error('PayPal business email or merchant ID required.')
  const fields = { cmd: '_cart', upload: '1', business, currency_code: currency }
  let idx = 0
  for (const item of items) {
    if (item.quantity <= 0) continue
    idx += 1
    fields[`item_name_${idx}`] = item.name
    fields[`amount_${idx}`] = (item.priceCents / 100).toFixed(2)
    fields[`quantity_${idx}`] = String(Math.floor(item.quantity))
  }
  if (!idx) throw new Error('Cart is empty.')
  return {
    actionUrl: sandbox ? 'https://www.sandbox.paypal.com/cgi-bin/webscr' : 'https://www.paypal.com/cgi-bin/webscr',
    fields,
  }
}

/** Builds a Shopify Cart Permalink URL from cart line items. */
export function buildShopifyCartUrl(domain, items) {
  const host = String(domain || '').trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '')
  if (!host) throw new Error('Shopify store domain required.')
  const pairs = items
    .filter(i => i.quantity > 0 && /^\d{4,24}$/.test(String(i.shopifyVariantId || '')))
    .map(i => `${i.shopifyVariantId}:${Math.floor(i.quantity)}`)
  if (!pairs.length) throw new Error('No valid Shopify Variant IDs in cart.')
  return `https://${host}/cart/${pairs.join(',')}`
}
