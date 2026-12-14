# Sponsored Products Search Terms

Find candidate keywords, negatives and product targets in Sponsored Products search data. Recommendations only.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Which search terms should I test as exact keywords?

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Requires an Amazon Ads MCP exposing ac_listProfiles, allv1_QueryAdvertiserAccount, allv1_AdsApiv1CreateReport, and allv1_AdsApiv1RetrieveReport (such as the Kuudo Amazon Ads MCP), plus a client-side execution facility that can fetch an HTTPS URL and parse CSV.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-sp-search-term-explorer v0.5.4](../../skills/amazon-ads-sp-search-term-explorer/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-sp-search-term-explorer.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
