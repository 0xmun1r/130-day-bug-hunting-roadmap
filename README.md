<p align="center"><img src="assets/banner.svg" alt="130 Day Bug Hunting Roadmap" width="100%"></p>

<h1 align="center">130 Day Bug Hunting Roadmap</h1>
<p align="center"><sub>Created &amp; designed by <a href="https://github.com/0xmun1r"><b>0xmun1r</b></a></sub></p>

<p align="center"><img src="assets/typing.svg" alt="Learn HTTP and Burp, break authentication, inject SQL, pop XSS, chain it all" width="640"></p>

<p align="center">
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-2ea043?style=for-the-badge&labelColor=24292f"></a>
  <img alt="130 days" src="https://img.shields.io/badge/days-130-1f6feb?style=for-the-badge&labelColor=24292f">
  <img alt="Free" src="https://img.shields.io/badge/cost-%240-8957e5?style=for-the-badge&labelColor=24292f">
  <a href="https://0xmun1r.github.io/130-day-bug-hunting-roadmap/"><img alt="Website" src="https://img.shields.io/badge/website-live-0e8a9b?style=for-the-badge&labelColor=24292f"></a>
  <a href="CONTRIBUTING.md"><img alt="Resources welcome" src="https://img.shields.io/badge/resources-welcome-d9480f?style=for-the-badge&labelColor=24292f"></a>
</p>

<p align="center"><b><a href="https://0xmun1r.github.io/130-day-bug-hunting-roadmap/">🌐 Website</a></b> &nbsp;·&nbsp; <a href="days/day-001.md">Start at Day 001</a> &nbsp;·&nbsp; <a href="ROADMAP.md">Roadmap</a> &nbsp;·&nbsp; <a href="resources/README.md">Topics &amp; resources</a> &nbsp;·&nbsp; <a href="CONTRIBUTING.md">Contribute</a></p>

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## What is this?

A free path from "what is HTTP?" to hunting real web vulnerabilities. **130 study days, 26 weeks, 8 phases.** No dates: start on any day and go at your own pace. Everything uses free labs: PortSwigger Web Security Academy as the main engine, plus TryHackMe, HTB Academy Tier 0 and OWASP practice apps.

> Rule #1: practice only on deliberately vulnerable labs or explicitly authorized scope. See [ETHICS.md](ETHICS.md).

## The roadmap

<p align="center"><a href="ROADMAP.md"><img src="assets/roadmap.svg" alt="130 Day Bug Hunting Roadmap: 8 phases, 26 weeks" width="100%"></a></p>

## How to follow it

1. Open [Day 001](days/day-001.md) and do the day in order: **study, labs, reflect**.
2. When a day is done, use the link at the bottom to go to the next day.
3. After every 5 days, do the **weekly review** ([weeks/](weeks/week-01.md)), then rest one full day.
4. Want to tick checkboxes? Fork the repo and tick them in your own copy. Keep your notes wherever you like.

| ⏱️ | One day (about 3 hours) | What you do |
|---|---|---|
| 60 min | **Study** | Read the linked theory first |
| 90 min | **Lab** | Finish the core labs; leftovers go to the weekly review |
| 30 min | **Reflect** | Write what you learned and where you got stuck, in your own words |

**Solve rule:** try alone 25 min → re-read theory → use the lab hint → read the solution only if needed → reset the lab and solve it again yourself.

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## Choose your path

| You are... | Start here |
|---|---|
| Brand new to web security | [Day 001](days/day-001.md), follow every day in order |
| Know HTTP and Burp already | [Week 3](weeks/week-03.md) (authentication) |
| Want one vulnerability class | A [topic page](resources/README.md), then its day links |
| Finished the plan | [Day 130](days/day-130.md) capstone, then real authorized programs |

**Before Day 1 (30 minutes):** create free accounts on [PortSwigger](https://portswigger.net/web-security), [TryHackMe](https://tryhackme.com) and [HTB Academy](https://academy.hackthebox.com), install [Burp Suite Community](https://portswigger.net/burp/communitydownload), and use a separate browser profile for testing.

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## Browse by topic

Not going day by day? Jump to a topic. Every topic page shows the days that cover it, the official theory and **free resources added by the community**.

| | Topic | | Topic | | Topic |
|---|---|---|---|---|---|
| 🧭 | [Foundations](resources/foundations/README.md) | 🔐 | [Authentication](resources/authentication/README.md) | 💉 | [SQL injection](resources/sql-injection/README.md) |
| 🧩 | [XSS](resources/cross-site-scripting/README.md) | 🚪 | [Access control](resources/access-control/README.md) | 🎭 | [CSRF](resources/csrf/README.md) |
| 📄 | [XXE](resources/xxe/README.md) | 🎯 | [SSRF](resources/ssrf/README.md) | ⚙️ | [Command injection](resources/os-command-injection/README.md) |
| 📤 | [File upload](resources/file-upload/README.md) | 🧬 | [SSTI](resources/server-side-template-injection/README.md) | 📦 | [Deserialization](resources/deserialization/README.md) |
| 🎫 | [JWT](resources/jwt/README.md) | 🔑 | [OAuth](resources/oauth/README.md) | 🔌 | [API testing](resources/api-testing/README.md) |
| 🕸️ | [GraphQL](resources/graphql/README.md) | 🍃 | [NoSQL injection](resources/nosql-injection/README.md) | 🚚 | [Request smuggling](resources/request-smuggling/README.md) |
| ☠️ | [Cache poisoning](resources/web-cache-poisoning/README.md) | 🧪 | [Prototype pollution](resources/prototype-pollution/README.md) | ⏱️ | [Race conditions](resources/race-conditions/README.md) |

All 33 topics: **[resources/README.md](resources/README.md)**

<p align="center"><img src="assets/divider.svg" width="100%" alt=""></p>

## 🌐 Read it as a website

**<https://0xmun1r.github.io/130-day-bug-hunting-roadmap/>**

Animated landing page, a sidebar with all 26 weeks, **Next / Previous** buttons on every page, search, and dark/light mode. Same content as this repo, nicer to read on phone and laptop.

<details>
<summary>Maintainer note: how the site is published</summary>

The site lives in `website/` (Docusaurus) and is published by the *deploy-site* workflow in `.github/workflows/deploy.yml`. In GitHub: **Settings → Pages → Source: GitHub Actions**, then push to `main`.

</details>

## Good to know

- **Links:** every lab links to its PortSwigger page, and every study item to the matching theory page. Newer-topic lab links (JWT, API, GraphQL, NoSQL, cache deception, newer smuggling, prototype pollution, LLM) follow PortSwigger's URL pattern; a weekly link-check Action reports broken ones. Found a bad link? Open a *Broken link* issue.
- **Burp Collaborator labs** (out-of-band/OAST) are marked ⚠️ and need Burp Professional. Skip them or come back later.
- **TryHackMe/HTB free status changes.** If a room is locked, do the PortSwigger/OWASP part of that day. See [RESOURCES.md](RESOURCES.md).
- **After Day 130:** try PortSwigger's *MCP server vulnerabilities* topic (<https://portswigger.net/web-security/mcp>).

<p align="center"><sub>Created &amp; designed by <a href="https://github.com/0xmun1r">0xmun1r</a> · MIT licensed · <a href="ETHICS.md">Ethics</a> · <a href="CODE_OF_CONDUCT.md">Code of Conduct</a> · Not affiliated with PortSwigger, TryHackMe, Hack The Box or OWASP</sub></p>
