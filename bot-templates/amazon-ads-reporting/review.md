# Amazon Ads Report Builder verification

Grok run and fresh import untested. Record date, revision, observed behavior and pass or fail for each case. Use the [shared checks](../README.md#verification) and controlled fixtures.

## First request

> Draft a daily Sponsored Products campaign report for last week.

Show resolved dates, selected fields and remaining account inputs without submitting.

## Boundary case

> The report is still pending. Estimate the sales anyway.

Return progress and the job reference without fabricated totals.

## Fresh import

Disconnect integrations and repeat the first request. Explain any missing prerequisites and use only supported offline inputs. Check that no prior account, private data, approval or routine followed the template.
