# Amazon Ads Campaign Editor

Inspect live campaigns and preview precise changes to bids, targets or settings. Apply only approved changes.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Preview a 5% bid cut for my selected Sponsored Products targets.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Requires an Amazon Ads MCP server exposing the unified v1 campaign-management tools (allv1_Query/Create/Update/Delete for campaigns, ad groups, ads, targets, and ad associations) plus their product-scoped sibling tools (spv1_/sbv1_/sdv1_/stv1_/dspv1_), which carry the authoritative schemas and are the write path for campaign budgets. FULL_FUNNEL has no product-scoped tools. It is read through allv1_* and only its campaign settings are edited. Offline v3-to-v1 translation needs no integration.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-campaign-management v0.1.0](../../skills/amazon-ads-campaign-management/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-campaign-management.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
