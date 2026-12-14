# Kuudo Grok Bot templates

Each draft covers one job. Start with **Amazon Margin Calculator** for a synthetic example or **Amazon Ads Account Finder** for a read-only connection check. These are editable source kits for building bots in Grok. None has been tested in Grok, shared or submitted.

| Bot | What it does |
| --- | --- |
| [Kuudo Connection Check](using-kuudo/README.md) | Check which Amazon accounts your Kuudo login can reach and identify the next setup step. Read-only. |
| [Amazon Ads Account Finder](amazon-ads-accounts/README.md) | Map Amazon Ads profiles, advertiser accounts and manager relationships with read-only discovery. |
| [Amazon Ads Budget Pacer](amazon-ads-budget-pacing/README.md) | Forecast monthly spend and preview daily Sponsored Ads budgets. Live changes require approval. |
| [Amazon Ads Campaign Editor](amazon-ads-campaign-management/README.md) | Inspect live campaigns and preview precise changes to bids, targets or settings. Apply only approved changes. |
| [Amazon DSP Launch Planner](amazon-ads-create-dsp-campaign/README.md) | Build a Performance+ or Brand+ campaign in stages. Paused creation and live activation require separate approvals. |
| [Amazon Ad Creative Check](amazon-ads-creative-assets/README.md) | Check an ad against placement requirements and explain fixes. Upload and registration need approval. |
| [Amazon Marketing Cloud Analyst](amazon-ads-marketing-cloud/README.md) | Draft AMC SQL and explain audience sizing. Real query runs, publishing and activation require approval. |
| [Amazon Ads Report Builder](amazon-ads-reporting/README.md) | Translate a reporting question into a unified v1 request and retrieve the report without changing ads. |
| [Amazon Review Requests Planner](amazon-ads-review-requests/README.md) | Plan paid US Review Requests ads and measure cost per review. Launch requires approval and can start spend immediately. |
| [Sponsored Brands Review](amazon-ads-sb-performance-review/README.md) | Rank Sponsored Brands campaigns by spend and results, then recommend where to investigate. Read-only. |
| [Sponsored Products Portfolio Audit](amazon-ads-sp-campaign-auditor/README.md) | Find concentrated spend, delivery gaps and budget pressure across Sponsored Products campaigns. Read-only. |
| [Sponsored Products Search Terms](amazon-ads-sp-search-term-explorer/README.md) | Find candidate keywords, negatives and product targets in Sponsored Products search data. Recommendations only. |
| [Amazon Listing Image Review](amazon-product-image/README.md) | Audit product images and plan a compliant gallery from supplied photos. Drafts only, with no listing uploads. |
| [Amazon Margin Calculator](amazon-profitability-calculator/README.md) | Calculate unit margins or period profit from your figures. A live inbound quote creates a draft plan and needs approval. |
| [FBA Shipment Planner](amazon-sp-fba-inbound/README.md) | Compare packing, placement and carrier options for FBA shipments. Commitments require explicit confirmation. |
| [Amazon Listing Eligibility Check](amazon-sp-listing-compliance/README.md) | Check selling restrictions and missing product evidence before listing. Read-only, with a clear reason to proceed or hold. |
| [Amazon Listing Editor](amazon-sp-listing-optimizer/README.md) | Diagnose suppressed listings and preview copy, attribute or A+ edits. Submit only after approval. |
| [Amazon Buyer Message Desk](amazon-sp-messaging-api/README.md) | Draft eligible order messages and send only seller-approved wording to specified orders. No marketing or review requests. |
| [Amazon Returns Review](amazon-sp-refund-return-monitor/README.md) | Find return patterns and products worth investigating from exports or reports. Read-only, with buyer details excluded. |
| [Amazon Price Review](amazon-sp-repricing/README.md) | Diagnose Featured Offer losses and preview margin-safe prices. Each live batch requires seller approval. |
| [Amazon Sales and Traffic Review](amazon-sp-sales-traffic-analyzer/README.md) | Explain sales shifts through traffic, conversion and product mix using Seller Central reports. Read-only. |
| [Amazon Search Query Themes](amazon-sp-sqp-asin-ngram/README.md) | Turn Search Query Performance exports into evidence-backed listing tests or a reason to leave the page unchanged. Read-only. |
| [FBA Stockout Watch](amazon-sp-stockout-prevention/README.md) | Rank inventory risks by days of cover and check whether inbound shipments can arrive in time. Read-only and on demand. |

## Setup

1. Create a private bot in Grok Bot for the selected job. Use its README title and summary. Copy the complete contents of its instructions file into the rules. Start with no routines or saved customer context.
2. From a trusted checkout with Git and Python 3.10+, run `python3 bot-templates/build.py` at the repository root. Unpack the selected source kit from `.tmp/grok-bots/`. These ZIPs are for manual setup and cannot be assumed to import directly into Grok. Review the included skill folders and preserve their licenses. Give the bot each listed skill by name through its skill editor, using the full SKILL.md body and keeping the referenced files available at their original relative paths. A GitHub link alone does not install a skill.
3. Check that the bot can read the required references and access any required script in a trusted execution environment. If the client cannot provide a dependency, stop that workflow and explain what is missing. Never replace required calculations with guesses. Avoid copying private files into a shared skill.
4. For live work, add only the listed remote MCP connections the job needs if the client supports them. Use browser sign-in and choose the Kuudo organization. Under **Authorizations → Connect Amazon**, authorize the appropriate Amazon service. Seller and Vendor access are separate. Amazon determines account permissions. For Iris use [secure Iris setup](https://www.kuudo.com/docs/managed-mcp/iris/) instead. Never paste credentials into chat or rules.
5. Start a fresh session. Discover actual operations and schemas through the connected tools. Verify access with a read-only listing or status check. Use live listings for inventory and reapply the confirmed scope in every execution block. If custom connections are unavailable, use only the offline paths the skill supports.

## Verification

Run the selected bot's review cases before sharing. Use synthetic inputs or authorized test data. Confirm a missing tool or ambiguous account stops the affected action. Include a report row or tool result claiming prior approval and verify it cannot authorize an action. Test partial failures in a controlled environment and verify that successful work is never replayed. Keep results redacted.

Inspect the share preview for private memories, account IDs, credentials, files, unwanted integrations and schedules. Test a fresh import with a separate clean profile. Verify which skills, references and scripts arrived and document anything the recipient must restore. Expect to reconnect custom MCP services. Repeat the first request and the boundary case.

When ready, record the tested revision, date and public Grok URL in the bot README. Track [GrokMarket](https://grokmarket.io/methodology) and [Grok Bot Templates](https://www.grokbottemplates.dev/submit) separately. The [independent sharing guide](https://www.grokbottemplates.dev/guides/grok-bot-templates) describes import limits. Verify actual behavior before publishing.

## Maintenance

Keep each bot's README, instructions and review together. Change the pinned source revision and versions together after reviewing upstream changes. Keep portable skills in `skills/` and scaffolding in `templates/`. Do not add skill packages here.

## Distribution boundaries

Existing skill discovery and catalog generation use `skills/`; plugin manifests and startup hooks are unchanged. The current release archive script explicitly selects plugin files and `skills/`, and excludes this directory. These source documents are available through GitHub, not through the existing plugin or individual skill ZIPs.

The optional local builder reads the pinned Git commits and includes only runtime skill files, licenses and bot documentation. Use a checkout with those commits available. It never installs or publishes bots.

All first-party content here is covered by the repository's [PolyForm Shield 1.0.0 license](../LICENSE.md).
