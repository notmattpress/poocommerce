---
post_title: Model Context Protocol (MCP) Integration
sidebar_label: PooCommerce MCP
category_slug: mcp
---

# Model Context Protocol (MCP) Integration

PooCommerce registers store operations as abilities in WordPress. AI assistants can discover and run those abilities through the Model Context Protocol (MCP), subject to WordPress and PooCommerce permissions.

## Connect an AI assistant

### MCP Adapter

Use the WordPress [MCP Adapter](https://wordpress.org/plugins/mcp-adapter/) to connect your client directly to a specific store or to test PooCommerce and extension abilities on a local development site. The adapter runs on your WordPress site and does not require a WordPress.com account. Local connections use WP-CLI, and remote connections use HTTPS with an Application Password for a user on that store.

Install the WordPress MCP Adapter plugin and follow [MCP Adapter setup and troubleshooting](./mcp-adapter-setup.md) to configure your client.

### WordPress MCP

WordPress MCP works with any PooCommerce store that connects to WordPress.com and enables MCP access, wherever the store is hosted. One connection can cover multiple sites on your account, and you can choose which tools the assistant can use in each site's MCP settings.

In your store's dashboard, go to **PooCommerce → Settings → AI tools** and select **Connect to WordPress.com** if your store is disconnected. Add the WordPress connector in your AI assistant and sign in with the WordPress.com account connected to your store. See [WordPress MCP](https://wordpress.com/ai/mcp/) for setup instructions for your assistant.

## Discover PooCommerce Abilities

After connecting, ask your AI assistant to list the PooCommerce abilities available on your store.

[See available PooCommerce abilities](./abilities.md)

If you're building an extension, see [Register and extend abilities](./register-and-extend-abilities.md).

:::info

**Developer Preview Notice**
The MCP implementation in PooCommerce is currently in developer preview. Implementation details, APIs, and integration patterns may change in future releases as the feature matures.

:::
