const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");
const musicDescription = document.getElementById("musicDescription");

if (music && musicButton && musicStatus && musicDescription) {

    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play()
                .then(function () {

                    musicStatus.textContent = "NOW PLAYING: Song Title";
                    musicDescription.textContent =
                        "Currently playing my chosen song. Enjoy listening~";

                    musicButton.textContent = "Ⅱ PAUSE";

                })
                .catch(function (error) {

                    console.log("Unable to play music:", error);

                    musicDescription.textContent =
                        "Unable to play the song. Please check the audio file.";

                });

        } else {

            music.pause();

            musicStatus.textContent = "MUSIC PAUSED";
            musicDescription.textContent =
                "Click play whenever you want to listen again.";

            musicButton.textContent = "▶ PLAY";

        }

    });

}