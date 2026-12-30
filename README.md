<p align="center">
  <img src="./imagenes/icono-192.png" alt="Icono de Adivina el personaje" width="120">
</p>
 
<h1 align="center">Adivina el personaje</h1>
 
<p align="center">
  <strong>Cada día, un personaje de Marvel. Tienes 6 intentos.</strong><br>
  Juego web diario hecho con JavaScript, sin frameworks ni dependencias.
</p>
 
<p align="center">
  <a href="https://adivina.joakio.dev"><img src="https://img.shields.io/badge/Jugar_ahora-2F6FDE?style=for-the-badge" alt="Jugar ahora"></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare">
</p>
 
<p align="center">
  <a href="#-características">Características</a> ·
  <a href="#-cómo-se-juega">Cómo se juega</a> ·
  <a href="#-cómo-funciona">Cómo funciona</a> ·
  <a href="#_-ejecutarlo-en-local">Ejecutarlo en local</a> ·
  <a href="#-próximos-pasos">Próximos pasos</a>
</p>
 
---
 
![Portada del juego](./imagenes/portada.png)
 
## ≡ Características
 
- ▦ **Uno nuevo cada día:** el mismo personaje para todo el mundo
- ╏ **Tablero adaptable:** cambia según el largo del nombre, de 4 a 8 letras
- ⌨ **Teclado en pantalla y físico:** marca por color las letras ya probadas
- ▧ **Partida guardada:** al volver, continúas donde la dejaste
- ✉ **Compartir resultado:** sin desvelar el personaje
- ▯ **Instalable:** adaptado a móvil, se puede añadir a la pantalla de inicio
 
---
 

## ⛶ Capturas
 
| Ordenador | Móvil |
|---|---|
| <img src="./imagenes/capturas/captura-pc.png" alt="Partida ganada en ordenador" width="480"> | <img src="./imagenes/capturas/captura-movil.png" alt="Resultado para compartir en móvil" width="240"> | 
---
-->
 
## ▷ Cómo se juega
 
| Color | Significado |
|---|---|
| 🟦 Azul | La letra está en su sitio |
| 🟨 Amarillo | La letra está en el nombre, pero en otro lugar |
| ⬛ Negro | La letra no está o ya no quedan más |
 
Los nombres están en inglés, sin espacios ni guiones.
 
---
 
## ⚙ Cómo funciona
 
**Comparar las letras.** Es la parte que más me costó. Si el personaje tiene una sola A y escribes dos, solo se puede marcar una. Para resolverlo, el intento se recorre dos veces:
 
1. La primera marca las letras que están en su sitio y las descuenta de las disponibles.
2. La segunda busca el resto entre las letras que quedan.
 
**El personaje del día.** No hay servidor. Se cuentan los días desde una fecha de inicio y ese número indica la posición en la lista.
 
**Guardar la partida.** Solo se guardan el día y los intentos. Al volver, el juego los repite y reconstruye el tablero.
 
**Limitación conocida.** Como todo se ejecuta en el navegador, la respuesta se puede averiguar mirando el código. Para evitarlo, los intentos tendrían que validarse en un servidor.

---
 
## ▦ Estructura
 
```
guess_character/
├── index.html         Página
├── style.css          Estilos
├── juego.js           Lógica: limpiar el texto y comparar letras
├── ui.js              Tablero, teclado, partida guardada y compartir
├── personajes.json    Lista de personajes
├── manifest.json      Datos para instalarlo en el móvil
├── imagenes/          Iconos y portada
└── fuentes/           Tipografía Fredoka
```
 
---
 
## >_ Ejecutarlo en local
 
Necesita un servidor local, porque carga los nombres desde un archivo:
 
```bash
git clone https://github.com/joak-io/guess_character.git
cd guess_character
python3 -m http.server
```
 
Después, abre `http://localhost:8000`.
 
---
 
## ⏭ Próximos pasos
 
- [ ] Racha y cuenta atrás hasta el siguiente personaje
- [ ] Validar los intentos en el servidor
- [ ] Pista en el quinto intento
- [ ] Jugar partidas de días anteriores
- [ ] Nombres de dos palabras
- [ ] Más personajes y modos por grupo
- [ ] Funcionar sin conexión
 
---
 
## ♟ Autor
 
**Joakio**, estudiante de Desarrollo de Aplicaciones Web · [GitHub](https://github.com/joak-io) · [LinkedIn](https://www.linkedin.com/in/joaqu%C3%ADn-sanz/) 
 
## © Créditos
 
- Interfaz inspirada en [kameelkas/Wordle](https://github.com/kameelkas/Wordle)
- Tipografía [Fredoka](https://fonts.google.com/specimen/Fredoka), con licencia OFL
 
## ⚖ Aviso
 
Proyecto personal, no oficial y sin ánimo de lucro. No está afiliado a Marvel ni a Disney. Los nombres de los personajes pertenecen a sus respectivos propietarios.
 