const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");
const musicDescription = document.getElementById("musicDescription");

const songTitle = "Song Title";

if (music && musicButton && musicStatus && musicDescription) {

    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play()
                .then(function () {

                    musicStatus.textContent = "NOW PLAYING:";
                    musicDescription.textContent = songTitle;

                    musicButton.textContent = "Ⅱ PAUSE";

                })
                .catch(function (error) {

                    console.log("Unable to play music:", error);

                });

        } else {

            music.pause();

            musicStatus.textContent = "MUSIC PAUSED";
            musicDescription.textContent =
                "Click play whenever you want to listen again.";

            musicButton.textContent = "▶ PLAY";

        }

    });