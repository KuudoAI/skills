# Sponsored Products Portfolio Audit

Find concentrated spend, delivery gaps and budget pressure across Sponsored Products campaigns. Read-only.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Audit last month's Sponsored Products portfolio for delivery gaps.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Requires a configured Amazon Ads MCP connection with reporting access, plus a client that can download an HTTPS file (local Python, a shell, or a code tool). Account discovery and report creation depend on the tools and schemas exposed by that server.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-sp-campaign-auditor v0.5.0](../../skills/amazon-ads-sp-campaign-auditor/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-sp-campaign-auditor.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
