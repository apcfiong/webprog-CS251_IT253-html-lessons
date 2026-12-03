document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");
    const musicStatus = document.getElementById("musicStatus");
    const musicDescription = document.getElementById("musicDescription");

    if (!music || !musicButton || !musicStatus || !musicDescription) {
        console.error("Music elements could not be found.");
        return;
    }

    musicButton.addEventListener("click", function () {

        console.log("Music button clicked!");

        if (music.paused) {
            music.play()
                .then(function () {
                    musicButton.textContent = "❚❚ PAUSE";
                    musicStatus.textContent =
                        "PLAYING - Magic Spells by Crystal Castles";
                    musicDescription.textContent = "Didn't know you were chill like that";
                })
                .catch(function (error) {
                    console.error("Playback failed:", error);
                });

        } else {
            music.pause();

            musicButton.textContent = "▶ PLAY";
            musicStatus.textContent = "PLAY MUSIC";
            musicDescription.textContent =
                "Click the button for vibes ⋆｡°✩";
        }
    });

});