# P64 SEO/GEO readiness

Scope: homepage and existing 19 converter routes only. No added paid service, tool routes, analytics or file-upload endpoint.

- Static direct answers and route-specific input/output checks, verified source-format links, and descriptive title/description/social metadata.
- Production-only JSON-LD WebSite, CollectionPage/ItemList, WebPage, WebApplication and BreadcrumbList. No invented ratings, reviews, authors, prices or last-modified dates.
- Production-only llms.txt generated from the same route catalogue and canonical origin, not a ranking guarantee or requirement.
- Preserve P30 fail-closed approval: engineering previews remain noindex, robots blocked, with no production sitemap, canonical, JSON-LD or llms.txt.
- In approved mode the existing wildcard Allow rule permits compliant search crawlers including Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot and PerplexityBot. CDN/WAF or managed robots rules may override this; test actual custom-domain responses with real crawler access evidence. Training bot decisions are separate and no new training policy is asserted here.
- Verify the production origin is owned and bound, configure GIS_SEO_LAUNCH=approved and GIS_PUBLIC_ORIGIN on main, deploy, verify all 20 pages, sitemap, llms.txt, header rules and real crawler access, then submit in Search Console/Bing Webmaster Tools. See P30_GUARDED_SEO_LAUNCH.md.
- Google AI search guidance: https://developers.google.com/search/docs/appearance/ai-features
- OpenAI crawler documentation: https://developers.openai.com/api/docs/bots

No domain has been inferred or indexing activated by this patch. Search rankings and citations are not asserted.
