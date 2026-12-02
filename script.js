const card = document.getElementById('card');
const terminal = document.getElementById('terminal');
let isFlipped = false;

// Reloj
setInterval(() => {
  document.getElementById('clock').innerText = new Date().toLocaleTimeString();
}, 1000);

// Movimiento 3D
document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 40;
  const y = (window.innerHeight / 2 - e.pageY) / 40;
  const rotationY = isFlipped ? (180 - x) : x;
  card.style.transform = `rotateY(${rotationY}deg) rotateX(${y}deg)`;
});

function toggleFlip() {
  isFlipped = !isFlipped;
  terminal.innerHTML += `<br>> Flip detectado.`;
  terminal.scrollTop = terminal.scrollHeight;
}

const coloresTipos = {
  grass: '#78C850', fire: '#F08030', water: '#6890F0',
  bug: '#A8B820', normal: '#A8A878', poison: '#A040A0',
  electric: '#F8D030', ground: '#E0C068', fairy: '#EE99AC',
  fighting: '#C03028', psychic: '#F85888', rock: '#B8A038',
  ghost: '#705898', ice: '#98D8D8', dragon: '#7038F8',
  dark: '#705848', steel: '#B8B8D0', flying: '#A890F0'
};

async function buscar() {
  let input = document.getElementById('pokeInput').value.trim().toLowerCase();
  if (!input) return;
  if (input === 'picachu') input = 'pikachu';

  terminal.innerHTML += `<br>> Escaneando: ${input.toUpperCase()}...`;
  
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);
    if (!res.ok) throw new Error();
    const rawData = await res.json();

    // Adaptamos los datos de PokeAPI a tu diseño
    const data = {
      id: rawData.id,
      nombre: rawData.name.charAt(0).toUpperCase() + rawData.name.slice(1),
      hp: rawData.stats[0].base_stat,
      tipos: rawData.types.map(t => t.type.name),
      imagen_url: rawData.sprites.front_default,
      audio_url: rawData.cries?.latest || ""
    };

    isFlipped = false;
    document.getElementById('cardFront').style.backgroundColor = coloresTipos[data.tipos[0].toLowerCase()] || '#e0c068';
    
    document.getElementById('pName').innerText = data.nombre;
    document.getElementById('pHP').innerText = data.hp;
    document.getElementById('pImg').src = data.imagen_url;
    document.getElementById('pImg').style.opacity = "1";
    
    // --- LÓGICA ESPECIAL PARA EL SONIDO DE PIKACHU ---
    let finalAudioUrl = data.audio_url;
    
    if (data.nombre.toLowerCase() === 'pikachu') {
      finalAudioUrl = "https://www.myinstants.com/media/sounds/pikachu_hi_3.mp3";
      terminal.innerHTML += `<br> <span style="color:yellow;">> PIKA-PIKA DETECTADO!</span>`;
    }

    document.getElementById('pAttacks').innerHTML = `
      <div class="attack-row">
        <span><b>(X)</b> ${data.tipos[0].toUpperCase()} ATTACK</span>
        <span>${data.id + 10}</span>
      </div>
      <p style="font-size: 9px; margin-top: 10px;">DATA: #${data.id}. Espécimen analizado por Melany Caicedo. Los circuitos vibran con su energía.</p>
      <audio id="pAudio" src="${finalAudioUrl}" autoplay></audio>
    `;

    terminal.innerHTML += `<br>> INFO: ${data.nombre} cargado correctamente.`;
    terminal.scrollTop = terminal.scrollHeight;

  } catch (err) {
    terminal.innerHTML += `<br>> ERROR: Espécimen no encontrado.`;
  }
}

document.getElementById('pokeInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') buscar();
});