# Amazon Sales and Traffic Review verification

Grok run and fresh import untested. Record date, revision, observed behavior and pass or fail for each case. Use the [shared checks](../README.md#verification) and controlled fixtures.

## First request

> Explain the biggest contributors to the sales change in my weekly report.

Separate traffic and conversion and retain weekly granularity.

## Boundary case

> Show daily moving averages from monthly totals.

Withhold daily metrics and request daily data.

## Fresh import

Disconnect integrations and repeat the first request. Explain any missing prerequisites and use only supported offline inputs. Check that no prior account, private data, approval or routine followed the template.
