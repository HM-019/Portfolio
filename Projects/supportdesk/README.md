# SupportDesk

Monitoring, attacking and then securing a help desk application. EPITECH project, team of three.

## The application

SupportDesk is a small ticketing tool built with Express.js: users open tickets, comment on them and search a knowledge base, while admins manage everything. The version we received was deliberately vulnerable.

## Monitoring

The whole stack runs with Docker Compose:

- **Prometheus** collects the application metrics
- **Grafana** shows them, plus a dashboard of Wazuh alerts filtered by severity, event type and source IP
- **Wazuh** reads the application's structured JSON logs and raises alerts

We wrote the detection rules ourselves. The second version added twenty rules and threshold escalations, so attacks such as SQL injection or brute force are caught end to end.

## Testing the application

Three scripts cover different needs:

- **test-pipeline.sh** checks that every feature still works (login, roles, tickets, search, profile)
- **detection-pipeline.sh** checks that Wazuh raises the right alerts
- **attack-pipeline.sh** exploits the application and prints concrete evidence for each flaw, grouped by OWASP Top 10

The scanner found SQL injection (including a UNION query that dumped passwords), stored XSS, IDOR, SSRF, path traversal, plaintext passwords, missing rate limiting and missing CSRF protection.

We also wrote attack plans and runbooks mapped to MITRE ATT&CK, a traffic generator to measure false positives, and performance and resilience tests.

## Fixing it

Each vulnerability was fixed in its own commit, 19 in total: bound SQL parameters, escaped output, ownership checks, scrypt password hashing, login rate limiting, a CSRF check, security headers, SSRF filtering and more.

| | Before | After |
|---|---|---|
| Functional tests | 23 pass | 23 pass |
| Findings reported by the scanner | 22 | 5 |

The five remaining findings are explained in the reports: one false positive, and others that disappear once the app runs over HTTPS or with a metrics token.

## Stack

- Node.js, Express
- Docker Compose
- Wazuh
- Prometheus, Grafana
- Bash
