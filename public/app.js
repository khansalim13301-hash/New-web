const playButton = document.getElementById("playButton");
const closeButton = document.getElementById("closeButton");
const playerSection = document.getElementById("playerSection");
const statusText = document.getElementById("statusText");
const gameContainer = document.getElementById("game");

function setStatus(message) {
  statusText.textContent = message;
}

function stopPlayer() {
  playerSection.hidden = true;
  gameContainer.innerHTML = "";
  // Reloading the page fully releases emulator workers and memory.
  window.location.hash = "";
}

closeButton.addEventListener("click", () => window.location.reload());

playButton.addEventListener("click", async () => {
  playButton.disabled = true;
  playerSection.hidden = false;
  playerSection.scrollIntoView({ behavior: "smooth", block: "start" });
  setStatus("Connecting to secure game storage…");

  try {
    const response = await fetch("/api/game-url", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok || !result.url) {
      throw new Error(result.error || "Could not get game URL");
    }

    setStatus("Loading emulator and game file. The 431 MB game may take time and mobile data.");
    window.EJS_player = "#game";
    window.EJS_core = "psp";
    window.EJS_gameUrl = result.url;
    window.EJS_gameName = "God of War: Ghost of Sparta";
    window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
    window.EJS_threads = true;
    window.EJS_startOnLoaded = true;
    window.EJS_color = "#45d7ff";
    window.EJS_backgroundColor = "#080b18";
    window.EJS_Buttons = {
      playPause: true,
      restart: true,
      mute: true,
      settings: true,
      fullscreen: true,
      saveState: true,
      loadState: true
    };

    const loader = document.createElement("script");
    loader.src = "https://cdn.emulatorjs.org/stable/data/loader.js";
    loader.async = true;
    loader.onload = () => setStatus("Emulator loaded. If the game does not start, check browser compatibility and storage permissions.");
    loader.onerror = () => setStatus("Emulator loader could not load. Check your internet connection and try again.");
    document.body.appendChild(loader);
  } catch (error) {
    setStatus("Error: " + error.message + ". Check Vercel environment variables and Filebase object name.");
    playButton.disabled = false;
  }
});
