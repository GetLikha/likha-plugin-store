import test from 'node:test'
import assert from 'node:assert/strict'
import { buildPayPalCartPayload, buildShopifyCartUrl } from '../src/index.mjs'

test('buildPayPalCartPayload generates sequential 1-based fields', () => {
  const res = buildPayPalCartPayload('shop@example.com', 'PHP', [
    { name: 'Iced Latte', priceCents: 18000, quantity: 2 },
    { name: 'Croissant', priceCents: 12000, quantity: 1 },
  ])
  assert.equal(res.actionUrl, 'https://www.paypal.com/cgi-bin/webscr')
  assert.equal(res.fields.cmd, '_cart')
  assert.equal(res.fields.upload, '1')
  assert.equal(res.fields.item_name_1, 'Iced Latte')
  assert.equal(res.fields.amount_1, '180.00')
  assert.equal(res.fields.quantity_2, '1')
})

test('buildShopifyCartUrl produces a valid multi-variant permalink', () => {
  const url = buildShopifyCartUrl('likha-demo.myshopify.com', [
    { shopifyVariantId: '1234567890', quantity: 2 },
    { shopifyVariantId: '9876543210', quantity: 1 },
  ])
  assert.equal(url, 'https://likha-demo.myshopify.com/cart/1234567890:2,9876543210:1')
})
