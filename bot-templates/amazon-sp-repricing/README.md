# Amazon Price Review

Diagnose Featured Offer losses and preview margin-safe prices. Each live batch requires seller approval.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Explain why my offer lost visibility before suggesting a lower price.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Selling Partner `https://sp.kuudo.com/mcp` for live work.

Amazon SP-API MCP (meta-tool pattern) for pricing, fees, listings, and reports. Degrades to advisory mode without it, where floors and competitive position depend entirely on seller-supplied figures.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-sp-repricing v0.3.0](../../skills/amazon-sp-repricing/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-sp-repricing.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
