document.addEventListener("DOMContentLoaded", function () {

    /* Music player elements */

    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");
    const musicStatus = document.getElementById("musicStatus");
    const musicDescription = document.getElementById("musicDescription");


    /* Functionality */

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


    /* Hamburger navigation elements */

    const menuToggle = document.getElementById("menuToggle");
    const mainNavigation = document.getElementById("mainNavigation");


    /* Hamburger navigation functionality */

    if (menuToggle && mainNavigation) {

        menuToggle.addEventListener("click", function () {

            mainNavigation.classList.toggle("active");

            const isOpen = mainNavigation.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });


        /* Close menu after selecting a section */

        const navLinks = mainNavigation.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                mainNavigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            });
        });
    }

});
