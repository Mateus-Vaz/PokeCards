import { savePokemon, getdeck } from "./db.js";

async function getPokemon() {
    const id = Math.floor(Math.random() * 150) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();
    return {
        id: data.id,
        name: data.name,
        image: data.sprites.front_default
    };
}

document.getElementById('openCard').onclick = async () => {
    const pokemon = await getPokemon();
    renderCard(pokemon);
};

function renderCard(pokemon) {
    const card = document.getElementById("card");
    card.innerHTML = `
    <div class="max-w-sm bg-white border border-gray-200 rounded-lg shadow-md">
        <img class="rounded-t-lg w-full bg-slate-200" 
        src="${pokemon.image}">

        <h5 class="mb-2 font-bold text-gray-900 text-2x1 traking-tight capitalize">${pokemon.name}</h5>

        <p class="mb-3 font-normal text-gray-700>#${pokemon.id}</p>
        <button onclick="addToDeck(${pokemon.id}, '${pokemon.name}', '${pokemon.image}')">
            Guardar
        </button>
    </div>
    `;
}

window.addToDeck = async function(id, name, image) {
    await savePokemon({ id, name, image });
    loadDeck();
};

async function loadDeck() {
    const result = await getdeck();
    const deckContainer = document.getElementById('deck');
    deckContainer.innerHTML = '';

    result.rows.forEach(row => {
        const p = row.doc;
        deckContainer.innerHTML += `
        <div class="card">
            <img src="${p.image}">
            <p>${p.name}</p>
            <p>lvl: ${p.level}</p>
        </div>
        `;
    });
}

loadDeck();