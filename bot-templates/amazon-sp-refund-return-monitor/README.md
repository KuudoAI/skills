# Amazon Returns Review

Find return patterns and products worth investigating from exports or reports. Read-only, with buyer details excluded.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Review this returns export without any shipment totals.

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Selling Partner `https://sp.kuudo.com/mcp` for live work.

Works from provided tabular exports without a live integration. Live retrieval requires a client-configured Amazon Selling Partner API integration exposing current report operations. Document, spreadsheet, or dashboard delivery requires corresponding host capabilities.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-sp-refund-return-monitor v0.7.1](../../skills/amazon-sp-refund-return-monitor/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-sp-refund-return-monitor.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
