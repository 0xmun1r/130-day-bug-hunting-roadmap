# Roadmap - 26 Weeks, 130 Study Days

<p align="center"><img src="assets/roadmap.svg" alt="130 Day Bug Hunting Roadmap: 8 phases, 26 weeks" width="100%"></p>

## Phase 0 - RECON & SETUP

_Legal boundaries, Burp, mapping, content discovery._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 🧭 [1](weeks/week-01.md) | 1-5 | Start, Legal Boundaries, Scope & Free Lab Setup | Work only in authorized labs or explicit scope; accounts and learning notebook ready. |
| 🛰️ [2](weeks/week-02.md) | 6-10 | Browser, Burp, Mapping & Content Discovery | Hand-map one application's attack surface and have a repeatable Burp workflow. |

## Phase 1 - IDENTITY

_Authentication and access control: who are you, what may you do._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 🔐 [3](weeks/week-03.md) | 11-15 | Authentication I - Enumeration & Brute-force Logic | Map the authentication flow, test with differential responses, stay account-safe. |
| 🔑 [4](weeks/week-04.md) | 16-20 | Authentication II - MFA, Remember-me & Password Reset | Break down 2FA, persistent login and reset flows step by step. |
| 🚪 [5](weeks/week-05.md) | 21-25 | Access Control I - Admin Functions & Vertical Escalation | Check role, ownership and HTTP method enforcement separately on every endpoint. |
| 🪪 [6](weeks/week-06.md) | 26-30 | Access Control II - Horizontal Escalation, IDOR & Workflow | Test object ownership, multi-step flows and Referer-based controls. |

## Phase 2 - INJECTION

_SQL injection and XSS across every context._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 💉 [7](weeks/week-07.md) | 31-35 | SQL Injection I - Data Retrieval, Login Bypass & UNION | Build the in-band SQLi sequence: detect, count columns, find text columns, extract. |
| 🗄️ [8](weeks/week-08.md) | 36-40 | SQL Injection II - Database Enumeration & Blind SQLi | Fingerprint databases, enumerate schemas, handle conditional and error-based blind SQLi. |
| ⏱️ [9](weeks/week-09.md) | 41-45 | SQL Injection III - Time-based, OAST & Filter Bypass | Finish the SQLi lab sequence including time delays, out-of-band and encoding bypasses. |
| 📜 [10](weeks/week-10.md) | 46-50 | Cross-Site Scripting I - HTML, Attribute & DOM Basics | Pick the right test by injection context: HTML, attribute, JavaScript or DOM. |
| 🧩 [11](weeks/week-11.md) | 51-55 | Cross-Site Scripting II - JavaScript Contexts & Filters | Break out of JS strings and templates; bypass tag and attribute filters. |
| 🛡️ [12](weeks/week-12.md) | 56-60 | Cross-Site Scripting III - Impact, CSP & AngularJS | Demonstrate real XSS impact; understand CSP, dangling markup and AngularJS sandbox escapes. |

## Phase 3 - BROWSER TRUST

_CSRF, SameSite, clickjacking, SOP and CORS._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 🎭 [13](weeks/week-13.md) | 61-65 | CSRF & SameSite | Understand state-changing requests, token lifecycle, cookie behavior and browser restrictions. |
| 🖼️ [14](weeks/week-14.md) | 66-70 | Clickjacking, Same-Origin Policy & CORS | Reason about browser trust boundaries and cross-origin data exposure. |

## Phase 4 - SERVER INTERNALS

_XXE, SSRF, traversal, command injection, upload, SSTI, deserialization, logic._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 📄 [15](weeks/week-15.md) | 71-75 | XML External Entity (XXE) | Understand parser behavior, direct and blind channels, and safe parser configuration. |
| 🌐 [16](weeks/week-16.md) | 76-80 | SSRF & Path Traversal | Test server-side fetches and the filesystem boundary. |
| ⚙️ [17](weeks/week-17.md) | 81-85 | OS Command Injection & File Upload | Probe the execution boundary and upload processing chain in safe labs. |
| 🧬 [18](weeks/week-18.md) | 86-90 | SSTI & Insecure Deserialization | Understand server-side interpreters and object reconstruction risk. |
| 🧠 [19](weeks/week-19.md) | 91-95 | Business Logic & Information Disclosure | Find broken workflow assumptions and exposed information beyond automation. |

## Phase 5 - MODERN STACK

_JWT, OAuth, APIs, GraphQL, NoSQL._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 🎫 [20](weeks/week-20.md) | 96-100 | JWT & OAuth | Test token-based authentication trust decisions and flow flaws. |
| 🔌 [21](weeks/week-21.md) | 101-105 | API Testing, GraphQL & NoSQL Injection | Test authorization, hidden surface, parser behavior and injection in modern APIs. |

## Phase 6 - ADVANCED

_Host header, caches, smuggling, prototype pollution, WebSockets, races._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 🏷️ [22](weeks/week-22.md) | 106-110 | Host Header & Web Cache Attacks | Understand front-end/back-end interpretation and shared cache boundaries. |
| 🚚 [23](weeks/week-23.md) | 111-115 | HTTP Request Smuggling | Understand parser disagreement and desynchronization in isolated PortSwigger labs only. |
| 🧪 [24](weeks/week-24.md) | 116-120 | Prototype Pollution, DOM, WebSockets & Race Conditions | Learn client/server object state, persistent connections and concurrency flaws. |

## Phase 7 - CAPSTONE

_No hints, mystery labs, retesting, your own methodology._

| Week | Days | Theme | Main output |
|---|---|---|---|
| 🔗 [25](weeks/week-25.md) | 121-125 | Advanced Integration & Free Challenge Rooms | Apply skills without topic hints and recognize vulnerability chains. |
| 🏁 [26](weeks/week-26.md) | 126-130 | Capstone - Mystery Labs, Re-testing & Personal Methodology | Test without vulnerability labels, verify remediation, consolidate notes, plan the next cycle. |
