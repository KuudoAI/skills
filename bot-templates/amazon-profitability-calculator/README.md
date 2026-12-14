# Amazon Margin Calculator

Calculate unit margins or period profit from your figures. A live inbound quote creates a draft plan and needs approval.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Calculate unit margin on a $30 sale with $10 landed cost and $8 total fees, no other costs.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Optional Selling Partner `https://sp.kuudo.com/mcp` for seller data and Amazon Ads `https://ads.kuudo.com/mcp` for ad spend.

Python 3 with standard library. Seller-supplied figures work without a connection.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-profitability-calculator v0.2.1](../../skills/amazon-profitability-calculator/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-profitability-calculator.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
