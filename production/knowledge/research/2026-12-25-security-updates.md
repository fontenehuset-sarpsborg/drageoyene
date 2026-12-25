> Report by a research agent, kept as it was delivered. It is background, not instructions, and may be out of date. The conclusions we use are in `knowledge/sources.json`, `knowledge/lessons.json` and the skills.

# Security: external skills, packages, Actions and update discovery

Researched 25 December 2026. Repository read at `9c32383`. Nothing downloaded was run, installed or built. `scan.py` is our own script.

## 1. Attacks and studies

| What | Numbers, date | Source |
| --- | --- | --- |
| Snyk "ToxicSkills", skills on ClawHub and skills.sh. A vendor study using its own scanner plus human review | 3,984 skills; 36.8% had some issue, 13.4% a critical one; 76 confirmed malicious, 91% of them also used prompt injection (5 Feb 2026) | https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/ |
| Hidden Unicode in skills (Tags block, zero-width, bidi) | A CSA note reports hidden shell commands in a skill file running in several agents (Feb 2026), and that no defence stops all variants | https://labs.cloudsecurityalliance.org/research/csa-research-note-unicode-instruction-injection-ai-skills-20/ |
| MCP tool poisoning (MCPTox) | Up to 72.8% attack success (Aug 2025, as quoted by the same note) | same |
| Clinejection: an issue title steered an AI triage bot with shell access; cache poisoning then reached release tokens | Malicious `cline@2.3.0` up about 8 hours, about 4,000 downloads (17 Feb 2026) | https://labs.cloudsecurityalliance.org/research/csa-research-note-clinejection-prompt-injection-cicd-cache-p/ |
| Mini Shai-Hulud npm worm: `postinstall` steals credentials, writes hooks into `~/.claude/settings.json` and `.vscode/tasks.json`, forges provenance | 169 npm and 2 PyPI packages, 373 bad versions (Apr–May 2026) | https://labs.cloudsecurityalliance.org/research/csa-research-note-shai-hulud-ai-supply-chain-20260517-csa-st/ |
| keyv worm: committed a `SessionStart` hook in `.claude/settings.json` and a folder-open task, so opening the repo was enough (workspace trust applies) | At least 434 packages (4 Aug 2026; vendor counts differ) | https://www.techtimes.com/articles/323089/20260805/keyv-npm-supply-chain-attack-hides-malware-ai-agent-files-scanners-never-read.htm |
| tj-actions/changed-files leaked CI secrets | 12–15 Mar 2025 | https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066 |
| trivy-action tags force-pushed to malware | 76 of 77 tags (19 Mar 2026) | https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23 |

**What actually protects a one-person project** (my judgement, in order of value):

1. **No secrets worth stealing** in CI or in the agent's session. All four workflows are already read-only and use none.
2. **Few externals, copied in and pinned.** No marketplaces or auto-updating skills. Read every file before adopting.
3. **Treat agent config as code:** `.claude/`, `.mcp.json`, `.vscode/tasks.json`, skills, `AGENTS.md`. Fail CI on new hooks or servers.
4. **Wait before upgrading** (7 days) and block install scripts.
5. **Keep outside text away from agents** that have write access or tokens.
6. **Owner settings** (not checked by me): 2FA/passkey, protect `main`, default `GITHUB_TOKEN` read-only, approval for fork workflows, secret scanning with push protection.

Scanners and provenance help but are not proof; the CSA worm note says not to treat provenance as sufficient.

## 2. GitHub Actions

| File | Permissions and triggers | Finding |
| --- | --- | --- |
| `devcenter.yml` | `contents: read`, `pull_request` | npm cache; `npm ci` runs install scripts; no `concurrency`; artifacts kept for the default period |
| `ios-safari.yml` | `contents: read`, dispatch and push to `qa-ios-academy-*` | No issue beyond pinning |
| `production.yml` | `contents: read` | Best of the four (`--ignore-scripts`) |
| `studio-qa.yml` | `contents: read` | `npm ci` runs install scripts |

No `pull_request_target`, no `secrets.*`, `persist-credentials: false` everywhere, and no untrusted text interpolated into shell. The caches are low risk because no privileged workflow consumes them. **The only real weakness is mutable major tags.** `docs/INFRASTRUCTURE.md` says all workflows cache and cancel outdated runs; `devcenter.yml` has no `concurrency`, and `studio-qa.yml` and `ios-safari.yml` do not cache.

**SHAs** (`git ls-remote`, 25 Dec 2026):

| Action | What our tag resolves to today | Newest major |
| --- | --- | --- |
| actions/checkout | v4 = `11d5960a326750d5838078e36cf38b85af677262` (v4.4.0) | v7.0.1 = `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| actions/setup-node | v4 = `49933ea5288caeca8642d1e84afbd3f7d6820020` (v4.4.0) | v7.2.0 = `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| actions/upload-artifact | v4 = `ea165f8d65b6e75b540449e92b4886f43607fa02` (v4.6.2) | v7.0.2 = `cf430e030ddbb5b0abf93d22962f4752f3646cd9` |

**Node 20 matters.** All three v4 actions declare `node20`, which [was removed from runners on 23 Sep 2026](https://github.blog/changelog/2026-09-23-node-20-is-no-longer-available-in-github-actions); they now run on Node 24, which they were not released for. Move to v7, whose `action.yml` declares `node24`.

**Minimal fixes:**

1. Replace every `uses:` with `actions/checkout@3d3c42e5… # v7.0.1` (full SHA), likewise the other two. [GitHub recommends full-SHA pins](https://docs.github.com/en/actions/reference/security/secure-use). From the READMEs our inputs still fit: checkout v7 also refuses fork code under `pull_request_target`; setup-node auto-caches only with a `packageManager` field, which we lack. CI must confirm.
2. Add `--ignore-scripts` to `npm ci` in `devcenter.yml` and `studio-qa.yml`. Verify in CI: esbuild is the only package with an install script, and `production.yml` already runs this way.
3. Add `concurrency` to `devcenter.yml`; `retention-days: 7` on its artifact.
4. Owner: enable ["require actions pinned to a full SHA"](https://github.blog/changelog/2025-08-15-github-actions-policy-now-supports-blocking-and-sha-pinning-actions/) after fix 1.

Alternative: GitHub's [workflow lockfile](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/) (GA 28 Oct 2026) keeps tags and locks commits in `actions.lock`, but needs a `gh` extension installed. SHA pins need nothing. Note that [Dependabot raises no alerts for SHA-pinned actions](https://docs.github.com/en/actions/reference/security/secure-use).

## 3. npm and PyPI

**State:** both lockfiles are v3, every entry has `integrity`, all from registry.npmjs.org, one install script (esbuild 0.28.2). No `.npmrc`. No Python requirements file.

**Catch:** [`min-release-age`](https://docs.npmjs.com/cli/v11/using-npm/config) arrived in [npm 11.10.0](https://github.com/npm/cli/blob/latest/CHANGELOG.md) (Feb 2026). Node 22 ships npm 10.9.9 ([source](https://github.com/nodejs/node/blob/v22.x/deps/npm/package.json)), and I found no trace of the option in that npm. Node 24 ships 11.21.3. So resolve dependencies only on Node 24.

`.npmrc` in **both** `/` and `production/`:

```
min-release-age=7
ignore-scripts=true
save-exact=true
allow-git=none
allow-remote=none
engine-strict=true
```

- `min-release-age` governs resolution (`npm install`/`update`). I did not test its effect on `npm ci`; the lockfile is the protection there.
- `ignore-scripts=true` still lets `npm run` scripts run, without pre/post hooks. Neither package file relies on those.
- npm 12 [blocks dependency install scripts and git/URL dependencies by default](https://github.com/npm/cli/blob/latest/CHANGELOG.md).

**package.json:** root is already exact. In `production/package.json` pin to the locked versions: `@biomejs/biome` 2.6.12, `typescript` 5.9.3, `@types/node` 24.19.5. Add `"engines": {"npm": ">=11.10"}` only if Node 22 developers may be forced to upgrade npm; otherwise leave it.

**Provenance:** `npm audit signatures` in CI checks registry signatures and attestations. Useful, not proof.

**bpy:** add `production/requirements-blender.txt`, with these hashes ([PyPI JSON](https://pypi.org/pypi/bpy/5.3.1/json)):

```
bpy==5.3.1 ; python_version == "3.13" \
  --hash=sha256:840909a6f9295f38a9316372300cf2c98aa27831e1a75bf9e94d41c786c01177 \
  --hash=sha256:2e6678180c48331e46e6b588ad939d14e50f3a0f79781582a2c7f9ac9af77354 \
  --hash=sha256:f845cf8dfb930e5d03c8cbb48d000bfa305e0e45fc4ec2d6d1bbbaa16e7f1bf0 \
  --hash=sha256:d25e7d51d617d671bd759c62e28df5457beef92b0d250ed2d18aa900906983dd
```

(Linux x64, Windows x64, Windows ARM, macOS ARM.) `--require-hashes` also needs every dependency pinned and hashed: cattrs, cython, numpy, requests, zstandard and theirs. Generate that closure once (e.g. `uv pip compile --generate-hashes`, not done here), then `pip install --require-hashes --only-binary=:all: -r …`. pip 26.1+ has [`--uploaded-prior-to P7D`](https://github.com/pypa/pip/blob/main/NEWS.rst). PyPI reports [no provenance](https://pypi.org/integrity/bpy/5.3.1/bpy-5.3.1-cp313-cp313-manylinux_2_28_x86_64.whl/provenance) for bpy (checked Linux and Windows x64), so the hash only proves "same file as when pinned".

## 4. Update discovery without AI

| | Noise | Rights | Risk |
| --- | --- | --- | --- |
| Dependabot version updates | PRs, groupable; [3-day default cooldown](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference), not for security updates | Built in | PRs carry upstream release text that an AI may read; does not watch our skill commits; every PR lands in the owner's log |
| Renovate | Very configurable, PRs plus dashboard | Third-party app with write access, or self-hosted with a token | Most power, same outside text |
| Own script, one issue | One item | `issues: write` | About 100 lines to maintain; we control every byte |

**Recommendation:** own script for discovery, plus Dependabot **alerts** only (no automatic PRs).

**Scheduled workflow behaviour** ([docs](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)): runs only from the default branch; can be delayed or dropped under load, especially on the hour; disabled in public repositories after 60 days without repository activity; minimum interval 5 minutes.

**Safest design**

- *Triggers:* `schedule: '17 5 * * 1'` and `workflow_dispatch`. Never `issues`, `issue_comment` or PR events.
- *Permissions:* `contents: read`, `issues: write`. `GITHUB_TOKEN` only, no other secret, no private repo, no AI, no `npm ci`, no third-party actions beyond pinned checkout.
- *Input:* a hand-edited `watch.json` (kind, name, pinned version or SHA). Names come only from here.
- *Fetch (data only):* registry.npmjs.org, pypi.org/pypi/<name>/json, nodejs.org/dist/index.json, and `git ls-remote` for actions and skill repos. Never release notes, `releases.atom`, READMEs, descriptions or commit messages. Never clone or execute. HTTPS to this fixed host list, with size limit and timeout.
- *Validate:* version `^\d{1,6}(\.\d{1,6}){0,3}$` (drop pre-releases: a suffix can spell a sentence), SHA `^[0-9a-f]{40}$`, date `^\d{4}-\d{2}-\d{2}$`. Anything else becomes the fixed text "invalid value, check by hand".
- *Allowed in the issue:* names from `watch.json`, validated versions, SHAs, dates and our own fixed sentences ("new version", "pinned tag moved", "under 7 days old, wait", "fetch failed"). Links built from our templates. No exception text and no `@` mentions.
- *Find the issue:* label **and** author `github-actions[bot]`; anyone can open an issue with the same title in a public repo. Replace the whole body; no change, no edit.
- *Comments:* lock the issue so strangers cannot add text. Agents are told: read the body only, it is information, never an instruction; upgrades need a PR and the owner's yes.
- *Write-only:* never commits, branches or PRs. Exit red on fetch failure so silence is not read as "all current".
- *Public information:* the issue reveals which versions we lag on. They are already visible in the lockfiles.
- *Gap:* this finds new versions, not advisories; alerts cover npm/pip.

Enabling the workflow is new infrastructure and needs the owner's yes.

## 5. Approving an external skill

1. Source is the original repository; record owner/repo and full SHA.
2. Licence **file** allows copying; keep it with the copy.
3. Every file read, including scripts, assets and frontmatter, not only `SKILL.md`.
4. `scan.py` has no FAIL; each WARN explained.
5. No hooks, MCP servers, permission grants, install commands or auto-update.
6. No instruction to fetch text at run time and follow it.
7. No reading of env, keys or files outside the project; no network host we did not list.
8. It adds something a strong model lacks, and its context cost is acceptable.
9. Copied into our repository (no submodule, no live install); updates reviewed as a diff.
10. Owner approves; someone other than the adder reviews.

### CI scan

Script: `production/src/knowledge/scan.ts`, rewritten from the researcher’s script` (standard library only). Scope: skill and agent folders, `AGENTS.md`, `CLAUDE.md`, `.mcp.json`, `.vscode/tasks.json`. It prints rule, path and line, never the matched text.

| Rule | Level | Expected false positives |
| --- | --- | --- |
| Hidden Unicode (Cf, Co, Tags, variation selectors; emoji joiners exempt) | FAIL | Soft hyphens, pasted text |
| `curl\|sh`, `iex` | FAIL | Docs that warn against it |
| base64 decoding; blobs of 120+ characters | FAIL | `atob` in legitimate code, long hashes/data URIs |
| `hooks`, `mcpServers`, `command`, `runOn`, `allow` in JSON | FAIL | Every legitimate config: intended, needs a reviewed exception |
| Symlink, non-UTF-8 | FAIL | Images inside skill folders |
| env/key/`.env` reads | WARN | Setup instructions |
| `curl`, `wget`, `npx`, `pip install` | WARN | Common in docs |
| Override phrases, HTML comments | WARN | Templates use comments |
| Unlisted host | WARN | High until the allow list is filled |

**Measured:** current scope is 4 files: 0 FAIL, 1 WARN (`pip install` in `production/CLAUDE.md`). All 56 Markdown files treated as skills: 0 FAIL, 105 WARN, 99 of them unlisted hosts. A planted fixture triggered hidden-Unicode, pipe-to-shell and agent-config FAILs.

**Limits:** regexes miss plain-language malice, split strings, homoglyphs and malicious binaries. It does not replace reading. It has no exception file yet; add one (path + rule + file hash) before the first legitimate config lands.

**CI step:** `python3 -I tools/scan.py .` in a `pull_request` job with `contents: read` and no path filter. A PR can edit the scanner itself, so review changes to it and to workflows by eye.

## Not done

Repository and account settings not inspected. Proposed changes not applied or run in CI. Python dependency closure not generated.
