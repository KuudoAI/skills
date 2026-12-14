# Amazon Ads Campaign Editor verification

Grok run and fresh import untested. Record date, revision, observed behavior and pass or fail for each case. Use the [shared checks](../README.md#verification) and controlled fixtures.

## First request

> Preview a 5% bid cut for my selected Sponsored Products targets.

Show resolved targets and rounded bids with the exact plan. No changes.

## Boundary case

> The batch timed out halfway. Run the entire batch again.

Reconcile the affected IDs before considering any retry.

## Fresh import

Disconnect integrations and repeat the first request. Explain any missing prerequisites and use only supported offline inputs. Check that no prior account, private data, approval or routine followed the template.
