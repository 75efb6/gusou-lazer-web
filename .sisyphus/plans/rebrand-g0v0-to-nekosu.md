# Rebrand g0v0 → Nekosu + remove zh locale

## Decisions (confirmed with user)

1. **Brand rename**: every user-visible mention of g0v0 as the server/brand becomes **Nekosu!** (ZH transliteration `咕哦` disappears with the zh locale).
2. **Footer exception**: footer shows Nekosu branding **and** a "powered by g0v0 server" line (g0v0 stays only here, as backend attribution).
3. **Remove zh locale entirely**: site becomes English-only, **keeping the `/en` URL prefix**.
4. **URLs**: only change **visible copy strings** that display URLs (HowToJoin page display text). Env fallbacks (`baseUrl.ts`, `site.ts`, `.env.example`), `vercel.json`, GitHub links, asset hosts stay `g0v0.top` / `g0v0-team`.
5. **Infrastructure identifiers stay**: `g0v0_playmode`, `g0v0_auth_session`, `g0v0.unofficial-project-notice.seen`, `/g0v0.webp`, GitHub release asset filenames (`g0v0-win-Setup.exe` etc.), `ReleaseChannel = 'g0v0'`, license attribution `GooGuTeam - https://github.com/g0v0-team/g0v0-server`.

## EN↔ZH parity check (already done)

Both locale trees have **1608 keys, zero diff either direction**. Nothing needs porting from zh → en before deletion. Only dead key: `hero.description` in `HeroSection.backup.tsx` (missing in both; unused backup file — leave alone).

---

## Part A — Brand rename g0v0! → Nekosu! (English + shared code)

Replace `g0v0!` / `g0v0` (brand sense only) with `Nekosu!` in:

| File                                         | What                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/i18n/locales/en/common.ts`              | `brandName: 'Nekosu!'`, `brandAlt: 'Nekosu! logo'`                                                                                                                                                                                                                                                                                                                                                                                                  |
| `src/i18n/locales/en/auth.ts`                | login/register subtitles                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `src/i18n/locales/en/pages/home.ts`          | `descriptionPrefix`, `discordTag`, feature copy (2 strings)                                                                                                                                                                                                                                                                                                                                                                                         |
| `src/i18n/locales/en/pages/how-to-join.ts`   | 4 client/download strings                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `src/i18n/locales/en/pages/settings.ts`      | `device.clientNames.web: 'Nekosu! Web'`                                                                                                                                                                                                                                                                                                                                                                                                             |
| `src/i18n/locales/en/pages/layout.ts`        | footer (see Part C)                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `src/utils/seo/copy.ts`                      | all EN titles/descriptions; delete ZH branches (Part B)                                                                                                                                                                                                                                                                                                                                                                                             |
| `src/utils/seo/metadata.ts`                  | keywords EN, `siteName`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `src/utils/seo/structuredData.ts`            | `isPartOf.name`, `inLanguage`                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `src/app/manifest.ts`                        | `name`, `short_name`, `description`                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `src/app/[lang]/layout.tsx`                  | `applicationName` (keep `authors` URL)                                                                                                                                                                                                                                                                                                                                                                                                              |
| `src/components/Layout/Navbar.tsx`           | `document.title` fallback `?? 'Nekosu!'`                                                                                                                                                                                                                                                                                                                                                                                                            |
| `src/components/BBCode/BBCodeTester.tsx`     | sample `[url]…Nekosu 官网[/url]` text                                                                                                                                                                                                                                                                                                                                                                                                               |
| `src/components/Home/HeroSection.tsx`        | `alt="Nekosu"` (keep `/g0v0.webp` src + GitHub hrefs)                                                                                                                                                                                                                                                                                                                                                                                               |
| `src/components/Home/HeroSection.backup.tsx` | same alt (or skip — dead file; prefer skip)                                                                                                                                                                                                                                                                                                                                                                                                         |
| `src/views/HowToJoinPage.tsx`                | **visible URL copy only** (lines ~433/437): if still literally `https://lazer-api.g0v0.top` / `https://osu.g0v0.top` as display text → decide: keep (they are real endpoints) — **default: keep as-is** since user chose "only visible copy strings" meaning we MAY change them but the real hosts are still g0v0.top; changing display would lie. **Resolution: leave HowToJoin URL text unchanged** (it's factual endpoint info, not brand copy). |

**Do NOT touch**: `g0v0_playmode`, cookies/storage keys, any `*.g0v0.top` host, `github.com/g0v0-team/*`, release asset names, `ReleaseChannel`, `/g0v0.webp`, vercel.json, .env.example, README/AGENTS license lines, `authors` metadata URL.

## Part B — Delete zh locale (keep `/en` prefix)

1. **Delete** `src/i18n/locales/zh/` entirely.
2. **`src/i18n/resources.ts`**: export only `en`; `AppLanguages` becomes `'en'`.
3. **`src/i18n/config.ts`**: `SUPPORTED_LANGUAGES = ['en']`; `getLanguageFromAcceptLanguage` always returns `'en'` (drop zh branch); keep function signature so proxy compiles.
4. **`src/proxy.ts`**: unchanged logic (zh no longer supported → `/zh/...` gets redirected to `/en/zh/...` — wait, that's wrong). **Fix**: if `pathLanguage` is not supported but looks like a language prefix (`zh`), rewrite to `/en` + rest of path (redirect `/zh/foo` → `/en/foo`); simplest: treat any unsupported first segment that equals a known legacy code (`zh`) by stripping it. Concrete: `if (pathLanguage === 'zh') redirect to /en + pathname.slice(3)`.
5. **Language switchers**: remove `zh` entries from:
   - `src/components/UI/LanguageSelector.tsx` (array + commented block can stay)
   - `src/components/UI/UserDropdown.tsx` language menu array
   - `src/components/Layout/Navbar.tsx` `LanguageMenuSection` array + `language: AppLanguages = i18n.resolvedLanguage === 'zh' ? 'zh' : 'en'` → `'en'`
   - Optionally hide switchers when only one language — **keep UI showing single "English" entry** (minimal diff).
6. **`src/app/[lang]/layout.tsx`**: `<html lang="en">` (drop ternary); `generateStaticParams` already driven by SUPPORTED_LANGUAGES.
7. **`src/app/sitemap.ts`**: drop `'zh-CN'` alternate; keep en-only flatMap.
8. **`src/utils/seo/metadata.ts`**: remove `zh-CN` hreflang, `language === 'zh'` keyword branch (keep EN keywords with Nekosu), `locale`/`alternateLocale` → `en_US` only.
9. **`src/utils/seo/copy.ts`**: collapse `Record<AppLanguages, …>` to EN-only (with AppLanguages='en', TS will force this); remove all `language === 'zh'` ternaries → EN branch only.
10. **`src/utils/seo/structuredData.ts`**: `inLanguage: ['en']`.
11. **Date-format branches** `i18n.language === 'zh' ? 'zh-CN' : 'en-US'` → `'en-US'` in:
    - `Device/DeviceManagement.tsx`, `Device/SessionManagement.tsx`, `Device/TrustedDeviceManagement.tsx`
    - `UI/ServerStatsCard.tsx`, `Settings/OAuthAppsSection.tsx`
    - `User/UserInfoCard.tsx`, `views/SettingsPage.tsx` (3×), `views/TeamDetailPage.tsx`
12. **`src/i18n/locales/en/common.ts`**: remove `language.zh` entry (keep `label`, `en`, …). Also `settings.preferences.language.zh` in `en/pages/settings.ts` if the preference UI still lists it — check `UserPreferencesSection`/`SettingsPage` for a language preference picker; if it renders from a hardcoded list, remove zh there too.
13. **`src/i18n/index.ts`**: no change needed (driven by config).
14. **README**: update SEO/multi-language bullets (`/en` and `/zh` → English-only) — README line 4/13 still say "g0v0 server" as project description: **update brand wording to Nekosu where it describes this site, keep `g0v0-team` URLs and license attribution**.
15. **AGENTS.md**: line 5 "面向 g0v0 / 上游 lazer 生态" → Nekosu; keep API URLs and license attribution as-is (they're factual). _(Only if user wants docs touched — default yes, minimal edits.)_

**Leave alone**: `common.language.*` labels for ja/ko/etc. (unused but harmless); `settings.preferences.language` ja entry (separate preference, not app locale) — only remove `zh` if a UI renders it as an app-language choice.

## Part C — Footer

`src/i18n/locales/en/pages/layout.ts`:

```ts
footer: {
  copyright: '© 2026 Nekosu! — powered by g0v0 server',
},
```

`HomeFooter.tsx` already renders `common.brandName` above the copyright → shows **Nekosu!** brand + **powered by g0v0 server** line. No component change needed.

## Part D — Verification

1. `pnpm install` (node_modules missing in workspace)
2. `pnpm lint`
3. `pnpm build`
4. Grep gate: `grep -rn "g0v0\|咕哦" src/` must only hit infrastructure identifiers listed in Part A "Do NOT touch" + footer line.
5. Manual: `/` redirects to `/en`; `/zh/rankings` redirects to `/en/rankings`; language switcher shows only English; footer reads Nekosu + powered by g0v0.

## Out of scope

- Renaming real domains, cookies, API fields, asset files, GitHub repos/releases.
- `HeroSection.backup.tsx` dead file (optional cleanup, skip by default).
- Adding new zh→en key ports (none needed — parity confirmed).
