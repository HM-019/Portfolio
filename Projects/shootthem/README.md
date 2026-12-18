# Shoot Them

A vertical 2D shoot 'em up written in Java with JavaFX. EPITECH project.

## The game

An astronaut tries to get home and a fleet of chickens stands in the way. The game has 5 levels, each made of 4 waves and a boss, so 25 rounds in total. Chickens drop eggs, meteorites fall faster as levels go on, and beating a boss unlocks a new weapon: machine gun, laser, then rocket launcher.

Along the way you can pick up food to heal, gifts that give special rockets with area damage, and bonuses such as a shield, triple shot or a few seconds of invincibility.

There is a short animated intro, a choice of three planes, a music volume setting and a sandbox mode for testing any level.

## Architecture

- **Strict MVC.** The model never imports JavaFX, so all the game rules can be tested without opening a window.
- **Two levels of inheritance**: `GameObject`, then `FallingObject` and `Enemy`, then eggs, meteorites, power-ups, chickens and bosses.
- **Template Method**: `Enemy.update()` is final and handles death; subclasses only implement how they move.
- **Strategy**: each weapon type and each meteorite trajectory carries its own behaviour, instead of long if/else chains.

## Quality

- 100 JUnit 5 tests that run in under a second
- JaCoCo fails the build below 80% line coverage on the model; current coverage is above 85%
- Javadoc generated with strict checks, failing on any warning

## Stack

- Java 17
- JavaFX 21
- Maven
- JUnit 5, JaCoCo
