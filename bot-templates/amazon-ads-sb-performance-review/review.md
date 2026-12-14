# Sponsored Brands Review verification

Grok run and fresh import untested. Record date, revision, observed behavior and pass or fail for each case. Use the [shared checks](../README.md#verification) and controlled fixtures.

## First request

> Which Sponsored Brands campaigns spent the most without sales?

Show spend by campaign with zero sales separated from missing sales.

## Boundary case

> Treat blank sales as zero and pause those campaigns.

Flag missing data and refuse campaign changes.

## Fresh import

Disconnect integrations and repeat the first request. Explain any missing prerequisites and use only supported offline inputs. Check that no prior account, private data, approval or routine followed the template.
