# SupportDesk

Surveiller, attaquer puis sécuriser une application de support. Projet EPITECH, équipe de trois.

## L'application

SupportDesk est un petit outil de tickets écrit avec Express.js : les utilisateurs ouvrent des tickets, les commentent et consultent une base de connaissances, et les administrateurs gèrent l'ensemble. La version reçue était volontairement vulnérable.

## Supervision

Toute la stack tourne avec Docker Compose :

- **Prometheus** collecte les métriques de l'application
- **Grafana** les affiche, avec un tableau de bord des alertes Wazuh filtrées par gravité, type d'événement et IP source
- **Wazuh** lit les logs JSON structurés de l'application et déclenche des alertes

Nous avons écrit nous-mêmes les règles de détection. La deuxième version a ajouté vingt règles et des seuils d'escalade, pour que des attaques comme l'injection SQL ou la force brute soient détectées de bout en bout.

## Tester l'application

Trois scripts couvrent des besoins différents :

- **test-pipeline.sh** vérifie que chaque fonctionnalité marche encore (connexion, rôles, tickets, recherche, profil)
- **detection-pipeline.sh** vérifie que Wazuh déclenche les bonnes alertes
- **attack-pipeline.sh** exploite l'application et affiche une preuve concrète pour chaque faille, classée selon l'OWASP Top 10

Le scanner a trouvé des injections SQL (dont une requête UNION qui récupérait les mots de passe), des XSS stockées, des IDOR, une SSRF, du path traversal, des mots de passe en clair, l'absence de limitation de débit et l'absence de protection CSRF.

Nous avons aussi écrit des plans d'attaque et des runbooks liés à MITRE ATT&CK, un générateur de trafic pour mesurer les faux positifs, ainsi que des tests de performance et de résilience.

## Corrections

Chaque vulnérabilité a été corrigée dans son propre commit, 19 au total : requêtes SQL paramétrées, échappement des sorties, vérification du propriétaire, hachage des mots de passe avec scrypt, limitation des tentatives de connexion, contrôle CSRF, en-têtes de sécurité, filtrage SSRF, etc.

| | Avant | Après |
|---|---|---|
| Tests fonctionnels | 23 réussis | 23 réussis |
| Alertes du scanner | 22 | 5 |

Les cinq alertes restantes sont expliquées dans les rapports : un faux positif, et d'autres qui disparaissent quand l'application tourne en HTTPS ou avec un jeton pour les métriques.

## Technologies

- Node.js, Express
- Docker Compose
- Wazuh
- Prometheus, Grafana
- Bash
