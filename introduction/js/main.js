const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

if (music && musicButton) {

    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play()
                .then(function () {
                    musicButton.textContent = "Ⅱ PAUSE MUSIC";
                })
                .catch(function (error) {
                    console.log("Unable to play music:", error);
                    musicButton.textContent = "▶ PLAY MUSIC";
                });

        } else {

            music.pause();
            musicButton.textContent = "▶ PLAY MUSIC";

        }

    });

    music.addEventListener("ended", function () {
        musicButton.textContent = "▶ PLAY MUSIC";
    });

}
