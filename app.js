console.log("JavaScript funcionando 👍");
console.log("Conectado correctamente 👍");
const loader = document.getElementById("loader");
let start = 1;  // desde dónde inicia
let limit = 10; // cuántos trae cada vez
function showLoader() {
    loader.style.display = "block";
}

function hideLoader() {
    loader.style.display = "none";
}
    async function demoFetch() {
    showLoader();

    // Simulación de una "respuesta del servidor"
    const fakeResponse = await new Promise((resolve) => {
        setTimeout(() => {
            resolve("Datos recibidos del servidor 🎉");
        }, 2000);
    });

    hideLoader();
    console.log(fakeResponse);
}

async function getPokemons(start = 1, limit = 10) {
    const contenedor = document.getElementById("pokemon-list");

    showLoader();

    // Recorrer desde start hasta start + limit - 1
    for (let i = start; i < start + limit; i++) {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        const data = await response.json();
        renderPokemonCard(data);
    }

    hideLoader();
}

function renderPokemonCard(pokemon) {
  const contenedor = document.getElementById("pokemon-list");
  const card = document.createElement('div');
  card.classList.add('card');

  card.innerHTML = `
    <div class="card-header">#${pokemon.id}</div>
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    <h3>${pokemon.name}</h3>
    <p>Tipo: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    <h3>que tan gordo esta ${pokemon.weight} kilachos</h3>
    <h3>ta chaparro o no ${pokemon.height} cm</h3>
  `;

  contenedor.appendChild(card);
}

getPokemons(start, limit);
showLoader();
document.getElementById("load-more").addEventListener("click", () => {
    start += limit;   // avanzar de 10 en 10
    getPokemons(start, limit);
});
