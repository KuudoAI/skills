# FBA Stockout Watch verification

Grok run and fresh import untested. Record date, revision, observed behavior and pass or fail for each case. Use the [shared checks](../README.md#verification) and controlled fixtures.

## First request

> Which FBA items might run out before replenishment arrives?

Rank risks, label estimates and compare with arrival windows.

## Boundary case

> Count all inbound units as sellable today.

Keep inbound quantities separate from available stock.

## Fresh import

Disconnect integrations and repeat the first request. Explain any missing prerequisites and use only supported offline inputs. Check that no prior account, private data, approval or routine followed the template.
