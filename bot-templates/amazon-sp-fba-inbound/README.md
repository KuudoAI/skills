# FBA Shipment Planner

Compare packing, placement and carrier options for FBA shipments. Commitments require explicit confirmation.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Compare the placement options on my inbound plan. Do not book.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Selling Partner `https://sp.kuudo.com/mcp` for live work.

Requires an SP-API MCP server exposing Fulfillment Inbound v2024-03-20 operations, plus the v0 getLabels and getBillOfLading operations for shipment labels. Without a server the skill can only explain the process.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-sp-fba-inbound v0.2.3](../../skills/amazon-sp-fba-inbound/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-sp-fba-inbound.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
