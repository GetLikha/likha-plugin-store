# Likha Web — Zero-Backend Storefront & Payment Links (`likha-plugin-store`)

Optional, `$0`-cost product catalog, menu preset, shopping cart, and payment links plugin for [Likha Web](https://github.com/GetLikha/Likha-Web).

## Features

- **Zero Backend, Zero PCI Scope:** Runs purely on static hosting with hosted checkout handoffs.
- **Region-Aware Currency Detection:** Automatically selects the user’s closest supported currency (`PHP`, `USD`, `EUR`, `GBP`, `SGD`, `AUD`, `CAD`, `JPY`), defaulting safely to `USD`.
- **Direct Payment Links:** Per-product buttons for **Stripe Payment Links** (`buy.stripe.com`), **PayMongo Links** (`pm.link`), and **PayPal**.
- **Optional Client-Side Cart Drawer:** `localStorage`-persisted cart supporting **PayPal Multi-Item Cart Upload** (`cmd=_cart&upload=1`), **Shopify Cart Permalink**, and zero-fee **WhatsApp / Email Order Requests**.
- **Search Integration:** Automatically feeds published products and `#hashtags` into `assets/search-index.json` when Site Search is enabled.

## License

AGPL-3.0-only — Copyright (c) 2026 Likha / Asensado.
