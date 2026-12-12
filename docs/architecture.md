# DockTallyr — proposed AWS architecture

DockTallyr is planned on AWS as a receiving-check service: it accepts packing slips, PO exports and receiving counts, builds a review queue for mismatches, and only applies quantity rules after a person has confirmed the catalog match.

## Request flow

1. Slip / PO / count
2. Amazon S3
3. Amazon Textract
4. Amazon Bedrock
5. Receiver confirms
6. AWS Lambda
7. DynamoDB
8. Variance export

## Services

### Amazon Textract

**Role:** Read packing slips

Extracts tables, item codes, descriptions, quantities and pack sizes from scanned and photographed supplier packing slips, keeping a link from every field to its place on the page.

### Amazon Bedrock

**Role:** Suggest catalog matches

Interprets abbreviated and inconsistent supplier product names and ranks likely catalog items, explaining which words, pack sizes and units support each suggestion for the receiver.

### AWS Lambda

**Role:** Apply variance rules

Runs quantity and unit-conversion rules — cases, inners, eaches, weights — against the PO and dock count once a match is confirmed, and raises shortages, overages and substitutions.

### Amazon S3

**Role:** Store source documents

Holds packing slip scans, PO exports and receiving count files encrypted at rest, organised by supplier and delivery so the original evidence is always one click away.

### Amazon DynamoDB

**Role:** Track exceptions and decisions

Records each exception, the reviewer decision on it, confirmed supplier aliases and recurring discrepancies by supplier, with fast reads for the dock workspace.

## Principles

- **Match first, then calculate** — Unit and quantity rules only run on lines a receiver has confirmed.
- **Evidence stays attached** — Every flagged line links back to the slip scan and the PO line.
- **Scales with the dock** — Serverless processing handles morning delivery peaks without idle servers.

## Safeguards

- **Receivers decide** — DockTallyr suggests matches and flags variances. A receiver confirms every match and every accepted count.
- **Visible reasoning** — Each suggested catalog match shows the supplier text, pack size and unit it was based on.
- **Substitutions never assumed** — A different item or pack size is always flagged for review, never silently mapped.
- **Separated client data** — Catalogs, aliases and documents are kept per customer, encrypted, with a full audit trail.

## MVP scope

We start with a single site and the suppliers that cause the most receiving queries. Your team uploads slips, PO exports and counts; DockTallyr extracts, suggests matches and queues variances; receivers review each one and the results feed the first variance export.

- Packing slip, PO and count upload
- Line-item extraction with source highlights
- Suggested catalog matches with receiver confirmation
- Shortage, overage, substitution and unit checks
- Reviewed variance export
