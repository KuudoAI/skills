# Amazon Marketing Cloud Analyst

Draft AMC SQL and explain audience sizing. Real query runs, publishing and activation require approval.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Draft a query for overlap between DSP and Sponsored Products. Do not run it.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Running queries and building audiences requires an Amazon Ads MCP exposing the amc_* tools and account discovery (such as the Kuudo Amazon Ads MCP), plus a client that can download an HTTPS file. Amazon Agent Atlas is optional. Bundled playbooks cover its absence. Planning and SQL drafting need no tools.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-marketing-cloud v0.6.0](../../skills/amazon-ads-marketing-cloud/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-marketing-cloud.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
