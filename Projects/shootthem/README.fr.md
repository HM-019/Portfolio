# Shoot Them

Un shoot 'em up 2D vertical écrit en Java avec JavaFX. Projet EPITECH.

## Le jeu

Un astronaute essaie de rentrer chez lui et une flotte de poulets lui barre la route. Le jeu compte 5 niveaux, chacun composé de 4 vagues et d'un boss, soit 25 manches au total. Les poulets lâchent des œufs, les météorites tombent de plus en plus vite et chaque boss vaincu débloque une nouvelle arme : mitrailleuse, laser, puis lance-roquettes.

En chemin, on peut ramasser de la nourriture pour se soigner, des cadeaux qui donnent des roquettes spéciales à dégâts de zone, et des bonus comme un bouclier, le tir triple ou quelques secondes d'invincibilité.

Il y a une courte introduction animée, un choix de trois avions, un réglage du volume de la musique et un mode bac à sable pour tester n'importe quel niveau.

## Architecture

- **MVC strict.** Le modèle n'importe jamais JavaFX, donc toutes les règles du jeu se testent sans ouvrir de fenêtre.
- **Deux niveaux d'héritage** : `GameObject`, puis `FallingObject` et `Enemy`, puis les œufs, météorites, bonus, poulets et boss.
- **Template Method** : `Enemy.update()` est final et gère la mort ; les sous-classes n'implémentent que leur déplacement.
- **Strategy** : chaque type d'arme et chaque trajectoire de météorite porte son propre comportement, au lieu de longues chaînes de if/else.

## Qualité

- 100 tests JUnit 5 qui s'exécutent en moins d'une seconde
- JaCoCo fait échouer le build sous 80 % de couverture de lignes sur le modèle ; la couverture actuelle dépasse 85 %
- Javadoc générée avec des vérifications strictes, qui échoue au moindre avertissement

## Technologies

- Java 17
- JavaFX 21
- Maven
- JUnit 5, JaCoCo
