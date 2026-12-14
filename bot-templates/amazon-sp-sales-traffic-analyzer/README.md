# Amazon Sales and Traffic Review

Explain sales shifts through traffic, conversion and product mix using Seller Central reports. Read-only.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Explain the biggest contributors to the sales change in my weekly report.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Selling Partner `https://sp.kuudo.com/mcp` for live work.

Requires Python 3.10+ and a writable filesystem to run the bundled analyzer and create report artifacts.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-sp-sales-traffic-analyzer v0.5.2](../../skills/amazon-sp-sales-traffic-analyzer/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-sp-sales-traffic-analyzer.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
