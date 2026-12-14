# Amazon Ads Budget Pacer

Forecast monthly spend and preview daily Sponsored Ads budgets. Live changes require approval.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Review this month's daily budgets against my spend plan. Propose only.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work.

Requires Python 3.10+. Offline proposals use bundled JSON inputs. Live reads and writes require an Amazon Ads integration. This bot runs on demand only.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-budget-pacing v0.3.1](../../skills/amazon-ads-budget-pacing/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-budget-pacing.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
