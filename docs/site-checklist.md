# Guardium Security site checklist

## Preview and verification

Run `npm run build`, then `npm run start -- --hostname 127.0.0.1 --port 3030`. Run `node --test tests/site-routes.test.mjs` with `GUARDIUM_TEST_ORIGIN=http://127.0.0.1:3030` to verify the local production build.

| Pages | Paths |
| --- | --- |
| Home | `/` |
| Services | `/services`, plus `static-guards`, `mobile-patrols`, `event-security`, `fire-flood-gas-watches`, `private-investigation-protection`, and `cctv-access-control` |
| Industries | `/industries`, plus `healthcare`, `commercial-yards`, `retail-shopping-centres`, `logistics-warehousing`, `property-management-residential`, `industrial-commercial-facilities`, and `construction` |
| Careers | `/careers`, `/careers/concierge-customer-service`, and `/careers/tactical-security-guard` |
| Search | `/sitemap.xml`, `/robots.txt` |

- [ ] At 320, 768, and 1440 px, check heading wraps, menu and footer spacing, horizontal overflow, and anchor clearance.
- [ ] Check keyboard menu navigation, Escape focus return, mobile link activation, and single-open FAQ behavior.
- [ ] Confirm quote and job application links generate drafts for the correct recipients. Stop at the draft.
- [ ] Check the Google profile link. Add only verified reviews to `lib/reviews.ts`.
- [ ] Update the expected job routes in the smoke test when the hiring catalogue changes. To close an opening, set its `open` flag to `false` and rebuild. Check that its route returns 404 and drops out of Careers and the sitemap.

## Before a public launch

- [ ] Confirm the two supplied roles are still open and accept applications by email. Verify each role's original posting date and work location before adding any job posting markup.
- [ ] Keep the existing WordPress content available on a separate HTTPS origin. Configure `GUARDIUM_LEGACY_ORIGIN` to that origin when building and running the replacement site. The legacy origin needs to serve the content directly and allow the replacement site to proxy it without redirecting requests back to the new site.
- [ ] On the cutover routing, check `/blogs/`, each featured article, a secondary article reached from the archive, archive links and assets, and `/privacy-policy/`. Verify legacy service redirects, check unknown new detail URLs still return 404, and retain the old site until these checks pass.
