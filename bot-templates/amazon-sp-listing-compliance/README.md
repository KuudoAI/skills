# Amazon Listing Eligibility Check

Check selling restrictions and missing product evidence before listing. Read-only, with a clear reason to proceed or hold.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Can I list this new product in the US if I have no ASIN yet?

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Selling Partner `https://sp.kuudo.com/mcp` for live work.

Uses the Listings Restrictions API (getListingsRestrictions) on an SP-API MCP server. Where the host also exposes Amazon's Seller Assistant (Amazon's Selling Partner connector does), it can confirm current rules live. Without it the gate runs on the bundled regulatory map and says so. Without any server it can still classify and ask, but can't check gating.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-sp-listing-compliance v0.1.3](../../skills/amazon-sp-listing-compliance/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-sp-listing-compliance.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
