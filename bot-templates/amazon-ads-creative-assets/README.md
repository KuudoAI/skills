# Amazon Ad Creative Check

Check an ad against placement requirements and explain fixes. Upload and registration need approval.

**Kuudo · Grok Bot · Unpublished draft · On demand**

## First request

> Why was my Sponsored Brands logo rejected?

## Setup

Follow the [Grok Bot setup guide](../README.md#setup). Use the title and description above and copy [instructions.md](instructions.md) into the bot rules.

Amazon Ads `https://ads.kuudo.com/mcp` for live work. Optional Amazon Agent Iris `https://iris.kuudo.com/mcp` for generation.

Creative specs and policy work standalone. Registering assets requires the Amazon Ads MCP (code-mode meta-tools) plus an out-of-band HTTP PUT for the upload step. Image generation requires an image tool.

### Skill sources

- [using-kuudo v0.6.0](../../skills/using-kuudo/SKILL.md)
- [amazon-ads-creative-assets v0.4.3](../../skills/amazon-ads-creative-assets/SKILL.md)
- [amazon-ads-accounts v1.2.1](../../skills/amazon-ads-accounts/SKILL.md)

Source revision `b390a066bbb4bcf878d2e6a7de6578d664208c8a`. The [local builder](../build.py) creates `.tmp/grok-bots/amazon-ads-creative-assets.zip` for manual setup.

## Release record

[Verification cases](review.md) · Grok share link pending · GrokMarket and Grok Bot Templates submissions pending.
