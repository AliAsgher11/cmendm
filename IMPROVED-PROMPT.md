# cmendm — Improved Master Prompt (Muse's additions marked ★)

Mehwish supplied the original 7 prompts on 8 Dec 2026. Muse reviewed them against
the live problems found on her 8 existing sites and added the missing rules below.
The site was then built to this spec (Astro, ~/workspace/cmendm).

## What the original prompts missed (★ = added by Muse)

1. ★ **Keyword cleaning before building.** The supplied keyword list was ~85% noise
   (camden bank, cmdm kpop, cmd jobs, cmendm haiti…). Rule added: cluster keywords by
   intent, keep only clusters that match the site's tool, delete the rest. Building
   pages for noise keywords creates thin junk pages — the same "Discovered, not
   indexed" problem Calcul Volume had (52 pages).
2. ★ **Character counting rule.** Meta titles ≤60 and descriptions 140–160 counted in
   CHARACTERS, never bytes (the 6 Dec audit bug: UTF-8 bytes inflated lengths and
   hid real overruns — AP Stats had a 103-char title live).
3. ★ **/sitemap.xml must not 404.** Add a permanent redirect /sitemap.xml →
   /sitemap-index.xml (Calcul Volume shipped with a 404 sitemap URL) and truthful
   <lastmod> dates in the sitemap from real content dates.
4. ★ **Minimum content depth per tool page.** Each sub-tool page: quick answer first,
   ≥450 words of unique body, how-it-works, formula breakdown, options/conversion
   chart, numbered steps, 3–4 FAQs written only for that page (no shared FAQ text —
   duplicated FAQs across pages read as duplicate content).
5. ★ **Internal linking rule.** Every tool page links to 3 related tool pages;
   homepage links to every tool; footer links to essential pages. (Missing from the
   original prompts; orphan pages were a real issue.)
6. ★ **One deployment stack decision FIRST.** "Convert to Astro" was prompt 5 of 7 —
   after design work. Rule: fix the stack (Astro + GitHub + Vercel) in prompt 1 so
   nothing is rebuilt.
7. ★ **Post-launch indexing plan.** On launch day: verify domain in Google Search
   Console + Bing Webmaster, submit sitemap-index.xml, request indexing for the
   homepage and top 5 tool pages, then check coverage weekly. (No prompt mentioned
   Search Console at all — the old sites sat unsubmitted.)
8. ★ **Performance budget.** Static output only, zero frameworks in the browser,
   system font stack (also satisfies "remove editorial fonts"), pages must pass
   PageSpeed 95+ mobile before launch.
9. ★ **www/non-www + trailing-slash policy fixed in config on day 1** (Calcul
   Volume's GSC showed 90 "Page with redirect" URLs from inconsistent links).
10. ★ **Analytics + verification meta placeholders in config** (Google/Bing codes
    live in one config file, never pasted into pages by hand).

## Keyword selection (Prompt 3's task — picked, CMD cluster only)

Main tool: **CMD Command Finder** (search a task → exact command + copy button)
plus a **Shutdown Timer Generator** (sliders → generated command, real-time).

25 sub-tools built: flush-dns, mac-address, serial-number, ip-address,
battery-report, system-uptime, restart-computer, shutdown-computer, sfc-scannow,
restore-health, check-disk, format-disk, rename-file, traceroute,
map-network-drive, query-user, run-as-administrator, device-manager,
task-manager, environment-variable, java-version, system-info,
create-admin-account, reset-admin-password, safe-mode — wait, that's 25 lines;
the build ships 25 guides (see src/data/commands.ts for the live list).

Rejected from the list (noise / wrong intent): camden*, cmdm kpop/members/haiti,
cmd jobs*, cmd jewelry, cymande, all cmnd/cm 2n-style code tokens, and the
"cmendm" NLP filler (the brand string itself has no search meaning — the CMD
task keywords carry the traffic).

## Build verification (9 Dec 2026)
- 32 pages built, 0 errors.
- Every page: title ≤60 chars, description ≤160 chars, exactly 1 H1, canonical ✓.
- Sitemap: 31 URLs with lastmod; /sitemap.xml redirect in vercel.json.
- JSON-LD: one @graph per page (Organization + WebSite + WebPage + page schema;
  FAQPage on home + every guide; BreadcrumbList on guides; WebApplication on home).
- Essential pages: Home, About, Contact (form with sending/success/error states +
  mailto fallback), Terms, Privacy, Sitemap, 404 (true 404 status).

## Still to do at launch
- Confirm domain (cmendm.com?) and set SITE_URL in astro.config.mjs.
- Create GitHub repo + Vercel project (batched, after the Vercel window clears).
- Homepage translations (master prompt Phase 5) — framework ready; translate
  homepage into the locale set as the next batch, exactly like the other 8 sites.
- GSC + Bing verification and sitemap submission on launch day.
