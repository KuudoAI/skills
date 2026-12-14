# Amazon Ads Account Finder

Map Amazon Ads profiles, advertiser accounts and manager relationships with read-only discovery.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Which US profiles are available and which are under a manager?

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Requires an Amazon Ads MCP exposing list_identities, allv1_QueryAdvertiserAccount, ac_listProfiles, ac_getProfileById, ac_getManagerAccountsForUser, and allv1_QueryAccountLink (such as the Kuudo Amazon Ads MCP). Conceptual questions need no tools.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-accounts.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
