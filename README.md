# 🖥️ Poké-OS Research Terminal v1.1

Interfaz web retro inspirada en el escritorio clásico de Windows 95 con efecto de monitor CRT y una carta Pokémon interactiva en 3D conectada a la PokeAPI.

## 🛠️ Tecnologías
* **Frontend:** HTML5, CSS3 (Perspectiva 3D, biseles retro y efecto scanlines), JavaScript (ES6 / Fetch API).
* **API Externa:** PokeAPI (`https://pokeapi.co/api/v2/pokemon/`).

## ⚙️ Funcionalidades
* **Consola Retro & Buscador:** Terminal simulada con historial en tiempo real que permite buscar Pokémon por nombre o número de Pokédex (con corrección automática para `"picachu"`).
* **Carta Coleccionable 3D:** Efecto de inclinación dinámica al mover el ratón, giro de 180° al hacer clic y cambio automático de color según el tipo elemental del Pokémon.
* **Audio Integrado:** Reproduce el grito oficial del Pokémon escaneado e incluye un *easter egg* de sonido clásico cuando se detecta a Pikachu.

## 🚀 Ejecución
1. Mantén los tres archivos (`index.html`, `style.css` y `script.js`) dentro de la misma carpeta.
2. Ábrelo mediante un servidor local (como **Live Server** en VS Code) para evitar bloqueos de red en peticiones `fetch`.
3. Escribe el nombre o ID de un Pokémon (ej. `pikachu`, `charizard`, `25`) y presiona **Enter** o **EJECUTAR SCAN**.
```[cite: 13, 14, 15]
