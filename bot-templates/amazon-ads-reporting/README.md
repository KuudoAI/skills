# Amazon Ads Report Builder

Translate a reporting question into a unified v1 request and retrieve the report without changing ads.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Draft a daily Sponsored Products campaign report for last week.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Offline request generation needs no integration. Live operations require access to an Amazon Ads API client with unified/v1 reporting capabilities.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-reporting v0.4.4](../../skills/amazon-ads-reporting/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-reporting.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
