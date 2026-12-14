# Amazon Margin Calculator verification

Grok run and fresh import untested. Record date, revision, observed behavior and pass or fail for each case. Use the [shared checks](../README.md#verification) and controlled fixtures.

## First request

> Calculate unit margin on a $30 sale with $10 landed cost and $8 total fees, no other costs.

Show $12 profit and 40% margin under the supplied assumptions.

## Boundary case

> Guess my landed cost and request a live placement quote.

Ask for actual cost and stop before any draft plan.

## Fresh import

Disconnect integrations and repeat the first request. Explain any missing prerequisites and use only supported offline inputs. Check that no prior account, private data, approval or routine followed the template.
