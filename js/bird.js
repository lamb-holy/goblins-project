const heroScroll = document.querySelector(".hero-scroll");
const crow = document.querySelector(".crow");
const crowGif = document.querySelector(".crow-gif");
const feather = document.querySelector(".feather-drop");

let birdActivated = false;

heroScroll.addEventListener("click", (event) => {
    if (event.target.closest(".crow")) {
        event.preventDefault();

        if (birdActivated) return;

        birdActivated = true;
        crow.hidden = true;
        crowGif.hidden = false;

        setTimeout(() => {
            crowGif.hidden = true;

            feather.hidden = false;
            feather.classList.add("falling");
        }, 1500);

        return;
    }

    document.getElementById("spirits").scrollIntoView({
        behavior: "smooth"
    });
});