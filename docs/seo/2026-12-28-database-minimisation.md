# Database minimisation — 28 December 2026

The public site already prerenders content from repository data. There are no database reads for public pages, pricing, service descriptions or images. Adding a query cache would not save database operations. Enquiries must not be cached or treated as duplicate requests based only on their content.

The enquiry handler now returns after the email provider accepts a validated enquiry. This avoids the former extra database insert and its network wait on every successfully emailed lead. Supabase remains a fallback for enquiries whose email fails or is not configured. Invalid, rate-limited and honeypot requests still do not reach storage. If neither email nor storage succeeds, visitors still receive an error rather than a false acknowledgement.

## Operational handoff

- Configure a verified email provider using the server-only variables in `.env.example`, then deploy those settings. Provider acceptance is not proof of inbox delivery; the owner should confirm receipt before removing the fallback.
- Keep direct WhatsApp and email contact options available.
- Review the database provider's current billing plan, storage, transfer and service status. Reduced query volume alone does not remove fixed fees or prove free-tier eligibility.
- Before disconnecting or cancelling any database, export records that must be retained and check for other consumers. No records or credentials are removed by this change. Existing enquiries will not be copied to email automatically.
- If the fallback is removed, email becomes the only website form delivery path; an email failure will be reported to the visitor.

## Verification

Mocked transport regressions cover all four enquiry types skipping storage after email acceptance, the real HTTP routing using mock responses, database-only operation, failure recovery and failure of both providers. They send no live enquiries. Release and lint results are recorded in the pull request.

URLs, public copy, pricing, metadata, keyword ownership and imagery are unchanged.
