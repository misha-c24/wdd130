const BOARD_GAMES = [
  {
    id: "shadow-hunters",
    name: "Shadow Hunters",
    cardName: "Shadow Hunters",
    players: "4-8",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/shadow-hunters.jpg",
    description: "Hidden-role deduction game where Shadow, Hunter, and Neutral characters battle to fulfill secret goals."
  },
  {
    id: "dice-forge",
    name: "Dice Forge",
    cardName: "Dice Forge",
    players: "2-4",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/dice-forge.jpg",
    description: "Build custom dice by snapping new faces onto die sides to earn resources and glory."
  },
  {
    id: "elfenland",
    name: "Elfenland",
    cardName: "Elfenland",
    players: "2-6",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/elfenland.png",
    description: "Travel across a fantasy map using transport cards and obstacles to visit towns efficiently."
  },
  {
    id: "cryptid",
    name: "Cryptid",
    cardName: "Cryptid",
    players: "3-5",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/cryptid.png",
    description: "Logic and deduction puzzle where players piece together clues to pinpoint a cryptid's location."
  },
  {
    id: "secret-hitler",
    name: "Secret Hitler",
    cardName: "Secret Hitler",
    players: "5-10",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/secret-hitler.png",
    description: "Social deduction card game set in 1930s politics with hidden alliances and policy votes."
  },
  {
    id: "kites",
    name: "Kites",
    cardName: "Kites",
    players: "2-6",
    time: "10 min",
    difficulty: "Simple",
    image: "board_game_images/kites.jpg",
    description: "Fast, real-time cooperative card game where players play matching colors to keep kites aloft."
  },
  {
    id: "masquerade",
    name: "Masquerade",
    cardName: "Masquerade",
    players: "4-12",
    time: "30 min",
    difficulty: "Unknown",
    image: "board_game_images/masquerade.jpg",
    description: "Bluffing and role-swapping party game where hidden identities shift constantly."
  },
  {
    id: "the-fox-experiment",
    name: "The Fox Experiment",
    cardName: "The Fox Experiment",
    players: "1-4",
    time: "60 min",
    difficulty: "Complex",
    image: "board_game_images/the-fox-experiment.jpg",
    description: "Roll-and-write and dice-drafting game about selective breeding and traits over generations."
  },
  {
    id: "cash-and-guns",
    name: "Cash & Guns",
    cardName: "Cash & Guns",
    players: "4-8",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/cash-&-guns.jpg",
    description: "Lighthearted standoff party game of bluffing, negotiation, and splitting loot."
  },
  {
    id: "nexus-ops",
    name: "Nexus Ops",
    cardName: "Nexus Ops",
    players: "2-4",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/nexus-ops.jpg",
    description: "Sci-fi tactical area-control game with dice combat, missions, and alien units."
  },
  {
    id: "finca",
    name: "Finca",
    cardName: "Finca",
    players: "2-5",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/finca.jpg",
    description: "Rondel movement and fruit-delivery game set on the island of Mallorca."
  },
  {
    id: "modern-art",
    name: "Modern Art",
    cardName: "Modern Art",
    players: "3-5",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/modern-art.jpg",
    description: "Auction and valuation game where players buy and sell contemporary artworks for profit."
  },
  {
    id: "the-vale-of-eternity",
    name: "The Vale of Eternity",
    cardName: "The Vale of Eternity",
    players: "2-4",
    time: "40 min",
    difficulty: "Medium",
    image: "board_game_images/the-vale-of-eternity.jpg",
    description: "Card-drafting and combo-building game where players tame dragons, spirits, and creatures."
  },
  {
    id: "brew",
    name: "Brew",
    cardName: "Brew",
    players: "2-4",
    time: "60 min",
    difficulty: "Complex",
    image: "board_game_images/brew.jpg",
    description: "Dice-placement and engine-building game about brewing potions and influencing elements."
  },
  {
    id: "potion-explosion",
    name: "Potion Explosion",
    cardName: "Potion Explosion",
    players: "2-4",
    time: "45 min",
    difficulty: "Simple",
    image: "board_game_images/potion-explosion.jpg",
    description: "Marble-clacking puzzle game where matching ingredients trigger chain reactions to brew potions."
  },
  {
    id: "canvas",
    name: "Canvas",
    cardName: "Canvas",
    players: "1-5",
    time: "30 min",
    difficulty: "Medium",
    image: "board_game_images/canvas.jpg",
    description: "Layer transparent art cards inside sleeves to create unique paintings and score icon combinations."
  },
  {
    id: "fools-gold",
    name: "Fool's Gold",
    cardName: "Fool's Gold",
    players: "3-5",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/fool's-gold.jpg",
    description: "Gold-prospecting game with shifting market values and push-your-luck digging."
  },
  {
    id: "dinosaur-island",
    name: "Dinosaur Island",
    cardName: "Dinosaur Island",
    players: "2-4",
    time: "90 min",
    difficulty: "Complex",
    image: "board_game_images/dinosaur-island.jpg",
    description: "Theme-park management game combining DNA drafting, park building, and visitor excitement."
  },
  {
    id: "flamecraft",
    name: "Flamecraft",
    cardName: "Flamecraft",
    players: "1-5",
    time: "60 min",
    difficulty: "Complex",
    image: "board_game_images/flamecraft.jpg",
    description: "Dragon-artisan resource game where players visit shops, gather goods, and enchant town locations."
  },
  {
    id: "parks",
    name: "Parks",
    cardName: "Parks",
    players: "1-5",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/parks.jpg",
    description: "Scenic trail-hiking game focused on collecting memories, taking photos, and visiting national parks."
  },
  {
    id: "wild-space",
    name: "Wild Space",
    cardName: "Wild Space",
    players: "1-5",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/wild-space.jpg",
    description: "Space-crew card game where recruiting specialists triggers chain reactions and bonuses."
  },
  {
    id: "root",
    name: "Root",
    cardName: "Root",
    players: "2-4",
    time: "90 min",
    difficulty: "Complex",
    image: "board_game_images/root.jpg",
    description: "Asymmetric woodland conflict game where each faction plays with distinct rules and win conditions."
  },
  {
    id: "pandemic",
    name: "Pandemic",
    cardName: "Pandemic",
    players: "2-4",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/pandemic.jpg",
    description: "Cooperative game where a specialist team races to contain outbreaks and discover cures."
  },
  {
    id: "cosmic-encounters",
    name: "Cosmic Encounters",
    cardName: "Cosmic Encounters",
    players: "3-6",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/cosmic-encounters.jpg",
    description: "Variable-power space negotiation and conflict game where alien abilities bend the rules."
  },
  {
    id: "tammany-hall",
    name: "Tammany Hall",
    cardName: "Tammany Hall",
    players: "3-5",
    time: "90 min",
    difficulty: "Complex",
    image: "board_game_images/tammany-hall.jpg",
    description: "Political ward-control and election game set in historical New York City."
  },
  {
    id: "roll-for-the-galaxy",
    name: "Roll for the Galaxy",
    cardName: "Roll for the Galaxy",
    players: "2-5",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/roll-for-the-galaxy.jpg",
    description: "Simultaneous dice-rolling and phase-selection game of building a galactic civilization."
  },
  {
    id: "fish-frenzy",
    name: "Fish Frenzy",
    cardName: "Fish Frenzy",
    players: "3-5",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/fish-frenzy.jpg",
    description: "Fast-paced card-matching game where players race to reel in matching fish cards."
  },
  {
    id: "carcassonne",
    name: "Carcassonne",
    cardName: "Carcassonne",
    players: "2-5",
    time: "35 min",
    difficulty: "Simple",
    image: "board_game_images/carcassonne.jpg",
    description: "Tile-placement game of building cities, roads, fields, and monasteries with followers."
  },
  {
    id: "the-chameleon",
    name: "The Chameleon",
    cardName: "The Chameleon",
    players: "3-8",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/the-chameleon.jpg",
    description: "Word-association bluffing game where one player tries to blend in without knowing the secret word."
  },
  {
    id: "dune-imperium",
    name: "Dune Imperium",
    cardName: "Dune Imperium",
    players: "1-4",
    time: "90 min",
    difficulty: "Complex",
    image: "board_game_images/dune-imperium.jpg",
    description: "Deck-building and worker-placement strategy game balancing alliances, spice, and combat."
  },
  {
    id: "clank",
    name: "Clank",
    cardName: "Clank",
    players: "2-4",
    time: "60 min",
    difficulty: "Medium",
    image: "board_game_images/clank.jpg",
    description: "Deck-building dungeon delve where making noise attracts the dragon while grabbing treasure."
  },
  {
    id: "dominion",
    name: "Dominion",
    cardName: "Dominion",
    players: "2-4",
    time: "30 min",
    difficulty: "Medium",
    image: "board_game_images/dominion.jpg",
    description: "Classic deck-building game where players buy kingdom cards to optimize their engine and score points."
  },
  {
    id: "onstage",
    name: "Onstage",
    cardName: "Onstage",
    players: "3-5",
    time: "30 min",
    difficulty: "Medium",
    image: "board_game_images/onstage.jpg",
    description: "Theater-themed game of staging performances, managing actors, and chasing spotlight points."
  },
  {
    id: "cartographers",
    name: "Cartographers",
    cardName: "Cartographers",
    players: "1-100",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/cartographers.jpg",
    description: "Flip-and-write map-drawing game where players chart terrains and scoring goals across four seasons."
  },
  {
    id: "viticulture",
    name: "Viticulture",
    cardName: "Viticulture",
    players: "1-6",
    time: "90 min",
    difficulty: "Complex",
    image: "board_game_images/viticulture.jpg",
    description: "Seasonal worker-placement game about running a vineyard, harvesting grapes, and aging wine."
  },
  {
    id: "sagrada",
    name: "Sagrada",
    cardName: "Sagrada",
    players: "1-4",
    time: "30 min",
    difficulty: "Medium",
    image: "board_game_images/sagrada.JPEG",
    description: "Dice-placement puzzle where players craft stained-glass windows following color and number rules."
  },
  {
    id: "lotr-trick-taking",
    name: "The Lord of The Rings the Fellowship of the Ring Trick Taking Game",
    cardName: "LOTR",
    players: "2-4",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/lotr-fellowship-trick-taking-game.jpg",
    description: "Cooperative trick-taking card game inspired by chapters of The Fellowship of the Ring."
  },
  {
    id: "point-salad",
    name: "Point Salad",
    cardName: "Point Salad",
    players: "2-6",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/point-salad.jpg",
    description: "Quick card-drafting game where players pick veggie cards or scoring criteria to build high-point salads."
  },
  {
    id: "cubirds",
    name: "Cubirds",
    cardName: "Cubirds",
    players: "2-5",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/cubirds.jpg",
    description: "Bird-herd card game where sliding bird rows lets you collect flocks for your sanctuary."
  },
  {
    id: "poetry-for-neanderthals",
    name: "Poetry for Neanderthals",
    cardName: "Poetry for Neanderthals",
    players: "2-100",
    time: "20 min",
    difficulty: "Simple",
    image: "board_game_images/poetry-for-neanderthals.jpg",
    description: "Party guessing game where clues must use only single-syllable words or risk getting bopped."
  },
  {
    id: "far-away",
    name: "Far Away",
    cardName: "Far Away",
    players: "2-6",
    time: "30 min",
    difficulty: "Medium",
    image: "board_game_images/far-away.jpg",
    description: "Card-drafting exploration game scored in reverse order from the last card played to the first."
  },
  {
    id: "not-alone",
    name: "Not Alone",
    cardName: "Not Alone",
    players: "2-7",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/not-alone.jpg",
    description: "Asymmetric survival game where stranded explorers try to evade a hunting alien creature."
  },
  {
    id: "antidote",
    name: "Antidote",
    cardName: "Antidote",
    players: "2-7",
    time: "20 min",
    difficulty: "Simple",
    image: "board_game_images/antidote.png",
    description: "Fast deduction card game where players eliminate poisoned formulas to find the safe antidote."
  },
  {
    id: "coup",
    name: "Coup",
    cardName: "Coup",
    players: "2-6",
    time: "15 min",
    difficulty: "Medium",
    image: "board_game_images/coup.jpg",
    description: "Rapid bluffing and influence game where players claim character powers and challenge rivals."
  },
  {
    id: "the-bottle-imp",
    name: "The Bottle Imp",
    cardName: "The Bottle Imp",
    players: "2-4",
    time: "30 min",
    difficulty: "Simple",
    image: "board_game_images/the-bottle-imp.jpg",
    description: "Trick-taking game with a twist: holding the bottle imp at the end costs you points unless sold lower."
  },
  {
    id: "arboretum",
    name: "Arboretum",
    cardName: "Arboretum",
    players: "2-4",
    time: "45 min",
    difficulty: "Medium",
    image: "board_game_images/arboretum.png",
    description: "Tactical card-laying game of planting ascending tree paths and holding scoring rights."
  },
  {
    id: "love-letters",
    name: "Love Letters",
    cardName: "Love Letters",
    players: "2-6",
    time: "30 min",
    difficulty: "Medium",
    image: "board_game_images/love-letters.jpg",
    description: "Compact deduction and risk game of delivering a letter to the princess using character cards."
  },
  {
    id: "regicide",
    name: "Regicide",
    cardName: "Regicide",
    players: "1-4",
    time: "20 min",
    difficulty: "Simple",
    image: "board_game_images/regicide.jpg",
    description: "Cooperative standard-deck card game where players combine suits and values to defeat royal bosses."
  },
  {
    id: "doctor-who-fluxx",
    name: "Doctor Who Fluxx",
    cardName: "Doctor Who Fluxx",
    players: "2-6",
    time: "20 min",
    difficulty: "Simple",
    image: "board_game_images/doctor-who-fluxx.png",
    description: "Ever-changing Fluxx card game featuring companions, the TARDIS, and shifting rules."
  },
  {
    id: "fluxx",
    name: "Fluxx",
    cardName: "Fluxx",
    players: "2-6",
    time: "20 min",
    difficulty: "Simple",
    image: "board_game_images/fluxx.jpg",
    description: "Chaotic card game where playing New Rule and Goal cards constantly changes how to win."
  },
  {
    id: "age-of-war",
    name: "Age of War",
    cardName: "Age of War",
    players: "2-6",
    time: "15 min",
    difficulty: "Simple",
    image: "board_game_images/age-of-war.jpg",
    description: "Quick dice-rolling game where players attack castles or steal them from opponents."
  },
  {
    id: "monopoly-deal",
    name: "Monopoly Deal",
    cardName: "Monopoly Deal",
    players: "2-5",
    time: "15 min",
    difficulty: "Simple",
    image: "board_game_images/monopoly-deal.jpg",
    description: "Fast-paced property-collecting card game with action cards, rent demands, and deals."
  }
];

let activeGameId = null;

document.addEventListener("DOMContentLoaded", () => {
  setupGameModal();
  renderCatalogue();
});

function renderCatalogue() {
  const grid = document.getElementById("catalogue-grid");

  grid.innerHTML = BOARD_GAMES
    .map(
      (game) => `
        <button type="button" class="game-card" data-game-id="${escapeHtml(game.id)}">
          <div class="game-card-top">
            <span>${escapeHtml(game.players)}</span>
            <span>${escapeHtml(game.time)}</span>
          </div>
          <div class="game-card-img-wrap">
            <img
              src="${escapeHtml(game.image)}"
              alt="${escapeHtml(game.cardName)}"
              class="game-card-img"
              loading="lazy"
              onerror="this.style.display='none';"
            >
          </div>
          <div class="game-card-name-box">${escapeHtml(game.cardName)}</div>
        </button>
      `
    )
    .join("");
}

function setupGameModal() {
  const modal = document.getElementById("game-modal");
  const closeBtn = document.getElementById("game-modal-close");
  const yesBtn = document.getElementById("game-modal-yes-btn");

  const imgEl = document.getElementById("game-modal-img");
  const titleEl = document.getElementById("game-modal-title");
  const playersEl = document.getElementById("game-modal-players");
  const timeEl = document.getElementById("game-modal-time");
  const diffEl = document.getElementById("game-modal-difficulty");
  const descEl = document.getElementById("game-modal-desc");
  const statusEl = document.getElementById("game-modal-status");

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".game-card");
    if (!card) return;

    const game = BOARD_GAMES.find((g) => g.id === card.dataset.gameId);
    if (!game) return;

    activeGameId = game.id;
    imgEl.style.display = "block";
    imgEl.src = game.image;
    imgEl.alt = game.name;
    imgEl.onerror = () => {
      imgEl.style.display = "none";
    };

    titleEl.textContent = game.name;
    playersEl.textContent = game.players;
    timeEl.textContent = game.time;
    diffEl.textContent = game.difficulty;
    descEl.textContent = game.description;

    statusEl.hidden = true;
    statusEl.textContent = "";
    modal.hidden = false;
  });

  yesBtn.addEventListener("click", () => {
    if (!activeGameId) return;
    const game = BOARD_GAMES.find((g) => g.id === activeGameId);
    if (!game) return;

    statusEl.hidden = false;
    statusEl.textContent = `Request noted for ${game.cardName} on Tuesday!`;
  });

  function closeModal() {
    modal.hidden = true;
    activeGameId = null;
  }

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}