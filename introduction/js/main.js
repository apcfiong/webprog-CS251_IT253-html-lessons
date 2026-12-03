const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");
const musicDescription = document.getElementById("musicDescription");

musicButton.addEventListener("click", function () {

    if (music.paused) {
        music.play()
            .then(function () {
                musicButton.textContent = "❚❚ PAUSE";
                musicStatus.textContent =
                    "NOW PLAYING - Magic Spells by Crystal Castles";
                musicDescription.textContent = "Enjoy the music! ⋆｡°✩";
            })
            .catch(function (error) {
                console.error("Audio playback failed:", error);

                musicStatus.textContent = "UNABLE TO PLAY MUSIC";
                musicDescription.textContent =
                    "Check the audio file or browser console.";
            });

    } else {
        music.pause();

        musicButton.textContent = "▶ PLAY";
        musicStatus.textContent = "PLAY MUSIC";
        musicDescription.textContent = "Click the button for vibes ⋆｡°✩";
    }
});