# Amazon Listing Editor

Diagnose suppressed listings and preview copy, attribute or A+ edits. Submit only after approval.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Audit a suppressed SKU and draft the smallest fix.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Selling Partner `https://sp.kuudo.com/mcp` for live work. Optional Amazon Agent Iris `https://iris.kuudo.com/mcp` for media.

Requires an SP-API MCP server exposing Listings Items (getListingsItem, searchListingsItems, patchListingsItem) and Catalog Items. Product Type Definitions, FBA Inventory, A+ Content, and Uploads operations are used when present. AI image and video work uses Amazon Agent Iris when connected, or else the user's own image-model key and a storage bucket. The bundled Python scripts need a host that can run them.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-sp-listing-optimizer v1.3.0](../../skills/amazon-sp-listing-optimizer/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-sp-listing-optimizer.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
