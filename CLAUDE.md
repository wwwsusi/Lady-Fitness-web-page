# CLAUDE.md: Lady-Fitness-web-page

@AGENTS.md

Public website of Lady Fitness Humenné (GitHub Pages / Vinext). Reply to the owner in Slovak. `AGENTS.md` above holds the governance rules; this file adds the short working notes.

## Facts and sources
- This repo is implementation truth only. Business facts (prices, hours, packages) come from Supabase and `wwwsusi/lady-fitness-core`; Drive holds assets. Do not copy a price or hour from old copy, README history or another page; if unsure, leave `TBD` and ask.
- The repo is public: no private business data, client data, keys or the original photo archive.
- Official logo: `LF_LOGO_FACEBOOK_PROFILE__FINAL.png`; the canonical small web logo stays as in the repo.

## Commands
- `pnpm dev`, `pnpm build`. After a change, build and look at the rendered page on phone and desktop width before handing it over.

## Approvals (owner must say yes in chat each time)
- Merge to `main`, publishing or deploying, deleting a branch.

## Working rules
- Branch and pull request for every change; record the source of any fact and what you checked.
- Check content, not titles: PRs are squash-merged and branches kept, so "ahead of main" does not mean unmerged. Compare files with `main`.
- Files saved on the owner's Mac go to `~/Downloads/LF/`; in a cloud session send files with the file tool.
