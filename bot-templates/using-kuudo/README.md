# Kuudo Connection Check

Check which Amazon accounts your Kuudo login can reach and identify the next setup step. Read-only.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Which US seller marketplaces can I access?

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp`, Selling Partner `https://sp.kuudo.com/mcp` or Amazon Agent Iris `https://iris.kuudo.com/mcp`.

Connect only the service being checked. Iris uses a status check without Amazon authorization.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/using-kuudo.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
