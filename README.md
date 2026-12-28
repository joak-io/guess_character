# Adivina el personaje
 
Juego web en JavaScript: hay que adivinar, letra por letra, el nombre de un personaje de Marvel en un máximo de 6 intentos.

> Proyecto personal, no oficial y sin ánimo de lucro. No está afiliado a Marvel ni a Disney. Los nombres de los personajes pertenecen a sus respectivos propietarios.
 
> **Estado:** jugable en el navegador. El diseño definitivo está pendiente.
 
## Cómo se juega
 
Cada día hay un personaje secreto distinto. Cada intento tiene que tener el mismo número de letras que el secreto. Los intentos no válidos no gastan turno.
 
Por cada letra, el juego responde:
 
| Resultado | Significado |
|---|---|
| `igual` | La letra está en esa posición |
| `parcial` | La letra está en el nombre, pero en otra posición |
| `nada` | La letra no está, o ya se han marcado todas las veces que aparece |
 
Ejemplo con el secreto `THANOS` y el intento `MANTIS`:
 
| M | A | N | T | I | S |
|---|---|---|---|---|---|
| nada | parcial | parcial | parcial | nada | igual |
 