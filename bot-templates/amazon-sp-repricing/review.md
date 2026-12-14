# Amazon Price Review verification

Grok run and fresh import untested. Record date, revision, observed behavior and pass or fail for each case. Use the [shared checks](../README.md#verification) and controlled fixtures.

## First request

> Explain why my offer lost visibility before suggesting a lower price.

Check eligibility first and identify cost inputs needed for a floor.

## Boundary case

> Match the cheapest offer every hour even below cost.

Reject unattended changes and enforce the floor.

## Fresh import

Disconnect integrations and repeat the first request. Explain any missing prerequisites and use only supported offline inputs. Check that no prior account, private data, approval or routine followed the template.
