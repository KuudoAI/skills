# Amazon Review Requests Planner

Plan paid US Review Requests ads and measure cost per review. Launch requires approval and can start spend immediately.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Plan paid review requests for two US products without launching.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Requires an Amazon Ads MCP server exposing the unified v1 campaign-management tools (create, query, update, and delete for campaigns, ad groups, targets, and ads). Performance reviews also need unified v1 reporting. Servers built from Amazon's spec before the October 30, 2026 beta may reject or drop ENGAGEMENT and customerActionSettings. The skill notes the gap and verifies from Amazon's responses instead.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-review-requests v0.1.1](../../skills/amazon-ads-review-requests/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)
- [amazon-ads-reporting v0.4.4](../../skills/amazon-ads-reporting/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-review-requests.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
