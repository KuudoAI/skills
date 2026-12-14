# FBA Stockout Watch

Rank inventory risks by days of cover and check whether inbound shipments can arrive in time. Read-only and on demand.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Which FBA items might run out before replenishment arrives?

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Selling Partner `https://sp.kuudo.com/mcp` for live work.

Requires an SP-API MCP server exposing FBA Inventory (getInventorySummaries), Sales (getOrderMetrics), and Fulfillment Inbound v2024-03-20 reads. Amazon's planning report also needs the Reports API and a host that can run the bundled Python 3.9+ script with outbound HTTPS. Charts render only where the host supports artifacts.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-sp-stockout-prevention v0.2.2](../../skills/amazon-sp-stockout-prevention/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-sp-stockout-prevention.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
