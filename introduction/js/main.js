const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");
const musicDescription = document.getElementById("musicDescription");

musicButton.addEventListener("click", function () {
    if (music.paused) {
        music.play();

        musicButton.textContent = "❚❚ PAUSE";
        musicStatus.textContent = "NOW PLAYING - Magic Spells by Crystal Castles";
    } else {
        music.pause();

        musicButton.textContent = "▶ PLAY";
        musicStatus.textContent = "PLAY MUSIC";
        musicDescription.textContent = "Click the button for vibes ⋆｡°✩";
    }
});