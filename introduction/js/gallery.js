const imageButtons = document.querySelectorAll(".gallery-image");

const imageViewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");
const closeViewer = document.getElementById("closeViewer");

imageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const image = button.querySelector("img");

        if (!image) {
            return;
        }

        const caption = button
            .closest(".gallery-item")
            .querySelector("figcaption");

        viewerImage.src = image.src;
        viewerImage.alt = image.alt;

        viewerCaption.textContent = caption
            ? caption.textContent
            : "";

        imageViewer.classList.add("active");
        document.querySelector(".navbar").style.display = "none";

    });

});

if (closeViewer) {

    closeViewer.addEventListener("click", function () {
        imageViewer.classList.remove("active");
        document.querySelector(".navbar").style.display = "block";
    });

}

if (imageViewer) {

    imageViewer.addEventListener("click", function (event) {

        if (event.target === imageViewer) {
            imageViewer.classList.remove("active");
            document.querySelector(".navbar").style.display = "block";
        }

    });

}

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && imageViewer) {
        imageViewer.classList.remove("active");
        document.querySelector(".navbar").style.display = "block";
    }

});
