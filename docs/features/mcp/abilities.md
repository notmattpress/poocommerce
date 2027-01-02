---
post_title: PooCommerce abilities
sidebar_label: PooCommerce abilities
sidebar_position: 2
---

# PooCommerce abilities

This catalog summarizes the abilities that PooCommerce core exposes through the WordPress MCP Adapter. Each ability checks the permissions of the connected WordPress user.

**Read** abilities only retrieve data. **Write** abilities can change data or trigger an action such as sending email. For the abilities available on your store, their current descriptions, and their input and output schemas, see [Discover PooCommerce Abilities](./mcp-adapter-setup.md#discover-poocommerce-abilities).

Each ability also declares [annotations](#tool-annotations-and-client-approval) that tell MCP clients whether it is read-only, destructive, or safe to repeat. These can change between releases, so check what your store reports, as described in [Discover PooCommerce Abilities](./mcp-adapter-setup.md#discover-poocommerce-abilities).

## Products

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/products-query` | Finds products by ID or catalog filters. | Read |
| `poocommerce/product-create` | Creates a product. | Write |
| `poocommerce/product-update` | Updates an existing product. | Write |
| `poocommerce/product-delete` | Moves a product to the trash or deletes it permanently. | Write |
| `poocommerce/product-attributes-query` | Lists global product attributes and their terms. | Read |
| `poocommerce/product-attribute-create` | Creates a global product attribute. | Write |
| `poocommerce/product-attribute-update` | Renames or changes the settings of a global product attribute. | Write |
| `poocommerce/product-attribute-delete` | Permanently deletes a global product attribute and its terms. | Write |
| `poocommerce/product-terms-query` | Finds product terms, such as categories, tags or shipping classes. | Read |
| `poocommerce/product-term-create` | Creates a product term, such as a category, tag or shipping class. | Write |
| `poocommerce/product-term-update` | Updates an existing product term. | Write |
| `poocommerce/product-reviews-query` | Finds product reviews and their ratings and moderation status. | Read |
| `poocommerce/product-review-update` | Changes the moderation status of a product review or reply. | Write |
| `poocommerce/product-review-reply` | Publishes a reply to a product review. | Write |

The product term abilities accept categories, tags, brands, shipping classes and global attributes. An extension adds a taxonomy it registers for products with the `poocommerce_ability_product_term_taxonomies` filter. The abilities then check access with that taxonomy's own capabilities.

## Orders

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/orders-query` | Finds orders by ID or order filters. | Read |
| `poocommerce/order-create` | Creates an order for a customer or guest. The order status can trigger stock changes and emails. | Write |
| `poocommerce/order-update` | Updates an order's details or line items. | Write |
| `poocommerce/order-update-status` | Changes an order's status. | Write |
| `poocommerce/order-delete` | Moves an order to the trash or deletes it permanently. | Write |
| `poocommerce/order-notes-query` | Lists an order's notes. | Read |
| `poocommerce/order-add-note` | Adds a private or customer-facing note to an order. | Write |
| `poocommerce/order-send-email` | Resends an order email. | Write |
| `poocommerce/order-refunds-query` | Lists an order's refunds. | Read |
| `poocommerce/order-refund-create` | Creates a refund for an order. It can also return funds through the payment gateway. | Write |

## Customers

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/customers-query` | Finds registered and guest customers and summarizes their order activity. | Read |
| `poocommerce/customer-create` | Creates a customer account and emails the customer a link to set a password, when the "New account" email is enabled. | Write |
| `poocommerce/customer-update` | Updates a registered customer's details, such as their name or address. | Write |

## Coupons

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/coupons-query` | Finds coupons by ID, code, or search term. | Read |
| `poocommerce/coupon-create` | Creates a coupon. | Write |
| `poocommerce/coupon-update` | Updates a coupon's details, such as its amount, expiry date, or usage limits. | Write |

## Marketing

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/marketing-channels-query` | Lists the marketing channels that active extensions register, with their setup, sync, and error status, and a link to finish setup. | Read |

## Shipping

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/shipping-zones-query` | Lists shipping zones with their regions and methods. | Read |
| `poocommerce/shipping-zone-create` | Creates a shipping zone for a set of regions. | Write |
| `poocommerce/shipping-zone-update` | Renames a shipping zone, changes its regions, or moves it in the matching order. | Write |
| `poocommerce/shipping-zone-delete` | Permanently deletes a shipping zone and its methods. | Write |
| `poocommerce/shipping-zone-method-create` | Adds a supported shipping method to a zone. | Write |
| `poocommerce/shipping-zone-method-update` | Changes a shipping method's settings or position in a zone. | Write |
| `poocommerce/shipping-zone-method-delete` | Permanently removes a shipping method from its zone. | Write |

## Taxes

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/tax-classes-query` | Lists the tax classes, with the standard class first. | Read |
| `poocommerce/tax-class-create` | Adds a tax class. | Write |
| `poocommerce/tax-class-delete` | Permanently deletes a tax class and its tax rates. | Write |
| `poocommerce/tax-rates-query` | Lists tax rates across tax classes. | Read |
| `poocommerce/tax-rate-create` | Adds a tax rate to a tax class. | Write |
| `poocommerce/tax-rate-update` | Updates specified fields of an existing tax rate. | Write |
| `poocommerce/tax-rate-delete` | Permanently deletes a tax rate. | Write |

## Payments

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/payment-gateways-query` | Lists payment gateways or retrieves a specific gateway. | Read |
| `poocommerce/payment-gateway-update` | Changes a gateway's availability or how it appears at checkout. | Write |

## Store settings

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/store-settings-get` | Summarizes store configuration, such as currency and checkout settings. | Read |
| `poocommerce/settings-groups-query` | Lists available settings groups. | Read |
| `poocommerce/settings-query` | Reads settings in one group that have been opted into ability reads. | Read |
| `poocommerce/settings-update` | Updates settings in one group that have been opted into ability writes. | Write |

## System status and maintenance

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/system-status-get` | Reports store diagnostics such as the PooCommerce version, order storage, enabled features, and installed plugins. | Read |
| `poocommerce/store-logs-query` | Reads recent entries from PooCommerce's own error and update logs, masking values that may identify a person. | Read |
| `poocommerce/system-status-tools-query` | Lists PooCommerce maintenance tools and identifies which ones can run through an ability. | Read |
| `poocommerce/system-status-tool-run` | Runs a supported maintenance tool, such as clearing a cache or rebuilding a lookup table. | Write |
| `poocommerce/scheduled-actions-query` | Lists background jobs from Action Scheduler with their status and dates, without their arguments. | Read |
| `poocommerce/scheduled-action-run` | Runs a pending background job, or retries a failed one. Core allows analytics imports and product lookup table jobs. | Write |
| `poocommerce/scheduled-action-cancel` | Cancels a pending background job. Core allows analytics report exports. | Write |

An extension makes its own background jobs available with the `poocommerce_ability_scheduled_action_run_hooks` and `poocommerce_ability_scheduled_action_cancel_hooks` filters, which take the hook names of the jobs. Add a job to the first one only when it can run early and more than once without harm, and to the second one only when the store keeps working without it.

## Agent readiness

| Ability ID | What it does | Effect |
| --- | --- | --- |
| `poocommerce/get-agent-readiness` | Reads current store checks and the latest saved product checks for AI shopping channels. | Read |
| `poocommerce/run-agent-readiness-check` | Starts an agent readiness check for a product or the whole store. | Write |

## Tool annotations and client approval

Each ability declares how it behaves in the `annotations` of its metadata. An MCP server such as the MCP Adapter passes these to MCP clients as [tool annotations](https://modelcontextprotocol.io/specification/2025-11-25/server/tools#tool-annotations):

| Ability annotation | MCP tool annotation | Meaning when `true` |
| --- | --- | --- |
| `readonly` | `readOnlyHint` | The ability does not change the store. |
| `destructive` | `destructiveHint` | The ability can overwrite or delete existing data. |
| `idempotent` | `idempotentHint` | Repeating a call with the same input has no further effect. |
| `open_world` | `openWorldHint` | The ability interacts with systems outside the site. |

MCP clients use these hints to decide when to ask the user for approval. A client may run a read-only tool without asking, ask for confirmation before a destructive one, or retry an idempotent one after a network error. What a client does with each hint is up to the client. The hints are not access control either: an ability's permission callback decides whether it runs, whatever its annotations say.

An annotation that an ability leaves out is not sent, and the client falls back to the MCP defaults: not read-only, destructive, not idempotent, and open world. A client that asks for approval before destructive tools will therefore ask before every tool without annotations, including ones that only read. When you [register an ability](./register-and-extend-abilities.md), set all three of `readonly`, `destructive`, and `idempotent`.

:::note

Clients read annotations from the MCP tools a server lists, not from abilities directly. A server that runs abilities through a shared, generic tool shows clients that tool's annotations instead of each ability's. How abilities are exposed depends on the server and its configuration; see the [MCP Adapter documentation](https://github.com/WordPress/mcp-adapter).

:::
