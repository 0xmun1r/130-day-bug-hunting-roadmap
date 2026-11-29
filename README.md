# 130-Day Bug Hunting Lab Plan

A free, hands-on, **date-free** learning plan: 130 study days across 26 weeks. Start on any day.

- **Daily rhythm:** 60 min study + 90 min lab + 30 min notes & research
- **Weekly rhythm:** 5 study days, 1 review session, 1 full rest day
- **Platforms:** PortSwigger Web Security Academy (main), TryHackMe (free rooms), HTB Academy Tier 0 (weeks 1-2 only), OWASP Juice Shop / WebGoat / crAPI
- **Rule #1:** practice only on deliberately vulnerable labs or clearly authorized scope. Never test a real target without permission.

## Start here

1. Read [RESOURCES.md](RESOURCES.md) and create the free accounts.
2. Open [Day 001](days/day-001.md).
3. Tick days in [progress/TRACKER.md](progress/TRACKER.md).
4. Copy [templates/daily-note.md](templates/daily-note.md) into `notes/` for each day.
5. Optional: generate a calendar from any start date:

```bash
python tools/make_schedule.py 2026-12-07          # writes SCHEDULE.md and schedule.ics
python tools/make_schedule.py 2026-12-07 --study-days mon,tue,wed,thu,fri --review sat
```

## Map

| File | Purpose |
|---|---|
| [ROADMAP.md](ROADMAP.md) | All 26 weeks at a glance |
| `weeks/week-NN.md` | Weekly overview, overflow labs, review checklist |
| `days/day-NNN.md` | The daily plan (study, labs, notes) |
| `templates/` | Daily note, weekly review, retest report, final skills scorecard |
| `tools/render.py` | Regenerates all Markdown from `data/plan.json` |
| `tools/check_links.py` | Checks every URL in the plan |

## How each day works

1. **Study (60 min):** read the linked theory first.
2. **Lab set (90 min):** *Core* labs must be finished today. *Overflow* labs move to the weekly review if time runs out. Never mix new topics into overflow time.
3. **Solve rule:** try alone for 25 min -> re-read theory -> use the lab hint -> only if needed, read the solution -> reset the lab and solve it again yourself.
4. **Notes (30 min):** not a formal report. Write what you learned, mistakes, request/response observations, root cause, new test ideas, remediation and open questions.

### The 30-minute note template

- What is today's topic in one sentence?
- What is the root cause and which trust boundary was broken?
- Which request, parameter, header, cookie, object or workflow mattered in the lab?
- Which response difference confirmed the vulnerability?
- The 5 most important learnings.
- Where did I go wrong, or which hypothesis failed?
- 3 new manual test ideas for the same vulnerability class.
- One false positive or non-impactful scenario.
- Impact and secure remediation in my own words.
- One question and one official reference to revisit tomorrow.

## Notes on links and access

- **Every lab links to its PortSwigger page**, and each study item links to the matching theory page. Most lab links come from a public lab list; newer labs (JWT, API testing, GraphQL, NoSQL, cache deception, newer smuggling, prototype pollution, LLM) use PortSwigger's standard URL pattern. Run `python tools/check_links.py` to verify all of them; a weekly GitHub Action does this too and writes `LINK_REPORT.md`. If a lab link ever fails, the day file also shows the topic page.
- **Burp Collaborator labs** (out-of-band / OAST) are marked with ⚠️. They need Burp Suite Professional; skip them or revisit them later if you only use Community.
- **TryHackMe and HTB access changes.** Rooms marked free when this plan was built can become Premium. If a room is locked, do the PortSwigger/OWASP part of the same day and skip the paid room.
- **Not in the 130 days:** PortSwigger's newer *MCP server vulnerabilities* topic (<https://portswigger.net/web-security/mcp>) is a good bonus after Day 130.

## Maintaining the plan

Edit `data/plan.json`, then run `python tools/render.py`. No dependencies beyond Python 3.8+.
