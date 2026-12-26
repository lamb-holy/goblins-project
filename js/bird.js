const heroScroll = document.querySelector(".hero-scroll");
const crow = document.querySelector(".crow");
const crowGif = document.querySelector(".crow-gif");
const feather = document.querySelector(".feather-drop");

let birdActivated = false;

heroScroll.addEventListener("click", (event) => {
    // Якщо натиснули на пташку
    if (event.target.closest(".crow")) {
        event.preventDefault();

        if (birdActivated) return;

        birdActivated = true;

        // Ховаємо звичайне зображення
        crow.hidden = true;

        // Показуємо GIF
        crowGif.hidden = false;

        // Після завершення анімації показуємо пір'їнку
        setTimeout(() => {
            crowGif.hidden = true;

            feather.hidden = false;
            feather.classList.add("falling");
        }, 1500);

        return;
    }

    // Звичайний клік по кнопці прокручує сторінку
    document.getElementById("spirits").scrollIntoView({
        behavior: "smooth"
    });
});