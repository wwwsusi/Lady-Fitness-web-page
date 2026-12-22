# CLAUDE.md: Lady-Fitness-web-page

@AGENTS.md

Public website of Lady Fitness Humenné (GitHub Pages, Vinext). `AGENTS.md` above holds the governance rules; Claude Code reads `CLAUDE.md`, not `AGENTS.md`, so it is imported here.

<!-- LF-SHARED:START identical in all four Lady Fitness repos; master is lady-fitness-core/MD files-management/26_CLAUDE_SHARED_BLOCK.md; change it there first and then copy it to every repo -->
## Shared rules (all Lady Fitness repos)
- Reply to the owner in Slovak, plain and short: what is done, what is open, what is needed from them.
- Facts: Supabase has live facts (prices, services, packages, campaigns); `lady-fitness-core` has rules and specs; Drive `lady.fitness.he` has files. Supabase wins for facts, core for rules. Never invent prices, hours or claims; unknown stays `TBD`.
- Use only the `lady.fitness.he` Google account. Never open, list or change a Drive folder the owner marked untouchable (they are named in the private `lady-fitness-core/CLAUDE.md`, never in a public repo).
- Never commit real client data, keys or tokens. Use synthetic data in tests and screenshots.
- The owner must say yes in chat before: merge to `main`, any database change, deleting a branch, approving a workflow run, publishing or sending anything.
- Check content, not titles: PRs are squash-merged and branches kept, so "ahead of main" does not mean unmerged. Compare files with `main`.
- One topic per branch and PR; never push to `main`.
- Files saved on the owner's Mac go to `~/Downloads/LF/`; in a cloud session send files with the file tool.
- File names are the same on Drive, Mac and in repos: `<ID>__<SHORT_DESCRIPTION>__<VARIANT>.<ext>` (for example `LF-CAM-009__PLAGAT_IMPULZ__V1.png`), no date in the name; campaign files carry `LF-CAM-###__`. Full rule: `lady-fitness-core` `03_PROJECT_INSTRUCTIONS.md`, section "Entity & Drive naming contract".
- If a change alters how the CRM works (screens, rules, switches, workflows, repos, backups), update the owner's visual "Ako funguje CRM" in the same work and end with "visual updated" or "visual not needed" (`lady-fitness-core` `22_CRM.md`, chapter 20).
<!-- LF-SHARED:END -->

## This repo
- This repo is implementation truth only. Business facts (prices, hours, packages) come from Supabase and `wwwsusi/lady-fitness-core`; Drive holds assets. Do not copy a price or hour from old copy or README history; if unsure, leave `TBD` and ask.
- The repo is public: no private business data, client data, keys or the original photo archive.
- Official logo: `LF_LOGO_FACEBOOK_PROFILE__FINAL.png`; the canonical small web logo stays as in the repo.
- Commands: `pnpm dev`, `pnpm build`. After a change, build and look at the rendered page on phone and desktop width before handing it over.
- Record the source of any fact and what you checked in the PR description.
