// import "./theme.js"

document.querySelector(".about-us-btn").addEventListener("click", () => {
    document.querySelector("#about-us").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector(".choose-btn").addEventListener("click", () => {
    document.querySelector("#services").scrollIntoView({
        behavior: "smooth"
    });
});


/* ================================
   REVIEWS CAROUSEL
================================ */

const track = document.getElementById("reviews-track");
const viewport = document.querySelector(".reviews-viewport");

const prevButton = document.querySelector(".prev-review");
const nextButton = document.querySelector(".next-review");

let comments = [];
let currentIndex = 0;
let visibleCount = 4;
let isAnimating = false;


// Визначаємо кількість карток на екрані
function getVisibleCount() {
    return Number(
        getComputedStyle(viewport)
            .getPropertyValue("--visible")
    ) || 4;
}


// Створюємо картку відгуку
function createReview(comment) {
    const card = document.createElement("article");
    card.classList.add("review-card");

    const stars = document.createElement("div");
    stars.classList.add("review-stars");

    stars.textContent = "★".repeat(
        Math.max(0, Math.min(5, Number(comment.stars) || 0))
    );

    stars.setAttribute(
        "aria-label",
        `${comment.stars} з 5 зірок`
    );

    const text = document.createElement("p");
    text.classList.add("review-text");
    text.textContent = comment.text;

    const name = document.createElement("p");
    name.classList.add("review-name");
    name.textContent = "— " + comment.name;

    card.append(stars, text, name);

    return card;
}


// Переміщуємо карусель
function moveCarousel() {
    const card = track.querySelector(".review-card");

    if (!card) return;

    const gap = parseFloat(
        getComputedStyle(track).gap
    ) || 0;

    const step = card.getBoundingClientRect().width + gap;

    track.style.transform =
        `translateX(-${currentIndex * step}px)`;
}


// Створюємо карусель
function buildCarousel() {
    visibleCount = getVisibleCount();

    track.innerHTML = "";

    // Клонуємо останні картки на початок
    const beforeClones = comments.slice(-visibleCount);

    // Клонуємо перші картки в кінець
    const afterClones = comments.slice(0, visibleCount);

    // Додаємо картки перед основними
    beforeClones.forEach(comment => {
        const card = createReview(comment);
        card.classList.add("clone");

        track.appendChild(card);
    });

    // Додаємо основні картки
    comments.forEach(comment => {
        track.appendChild(createReview(comment));
    });

    // Додаємо картки після основних
    afterClones.forEach(comment => {
        const card = createReview(comment);
        card.classList.add("clone");

        track.appendChild(card);
    });

    // Початкова позиція
    currentIndex = visibleCount;

    track.style.transition = "none";
    moveCarousel();

    // Повертаємо анімацію після встановлення позиції
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            track.style.transition = "";
        });
    });
}


// Наступний відгук
function nextReview() {
    if (isAnimating || comments.length <= visibleCount) return;

    isAnimating = true;

    currentIndex++;

    moveCarousel();
}


// Попередній відгук
function prevReview() {
    if (isAnimating || comments.length <= visibleCount) return;

    isAnimating = true;

    currentIndex--;

    moveCarousel();
}


// Обробляємо завершення анімації
track.addEventListener("transitionend", (event) => {
    if (event.target !== track || event.propertyName !== "transform") {
        return;
    }

    // Якщо дійшли до клонованих карток у кінці
    if (currentIndex >= comments.length + visibleCount) {
        currentIndex = visibleCount;

        track.style.transition = "none";
        moveCarousel();

        track.offsetHeight;

        track.style.transition = "";
    }

    // Якщо дійшли до клонованих карток на початку
    if (currentIndex < visibleCount) {
        currentIndex = comments.length + visibleCount - 1;

        track.style.transition = "none";
        moveCarousel();

        track.offsetHeight;

        track.style.transition = "";
    }

    isAnimating = false;
});


// Кнопки
nextButton.addEventListener("click", nextReview);
prevButton.addEventListener("click", prevReview);


// Завантажуємо відгуки з JSON
async function loadReviews() {
    try {
        const response = await fetch("./apies/coments.json");

        if (!response.ok) {
            throw new Error("Не вдалося завантажити відгуки");
        }

        comments = await response.json();

        if (!Array.isArray(comments) || comments.length === 0) {
            throw new Error("Список відгуків порожній");
        }

        buildCarousel();

    } catch (error) {
        console.error("Помилка завантаження відгуків:", error);

        track.textContent =
            "Наразі відгуки недоступні. Спробуйте пізніше.";
    }
}


// Перебудовуємо карусель при зміні розміру вікна
let resizeTimeout;

window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {
        if (comments.length > 0) {
            buildCarousel();
        }
    }, 150);
});

loadReviews();



// Примітка зірочка


const noteTrigger = document.querySelector(".note-trigger");
const notePopup = document.querySelector(".note-popup");

noteTrigger.addEventListener("click", (event) => {
    event.stopPropagation();

    const isHidden = notePopup.hidden;

    notePopup.hidden = !isHidden;
    noteTrigger.setAttribute("aria-expanded", String(isHidden));
});

// Закриваємо хмарку при натисканні поза нею
document.addEventListener("click", (event) => {
    if (!event.target.closest(".note-wrapper")) {
        notePopup.hidden = true;
        noteTrigger.setAttribute("aria-expanded", "false");
    }
});





// Форма

const serviceCategory = document.getElementById("service-category");

const detailsGroup = document.getElementById("details-group");
const customGroup = document.getElementById("custom-group");

const detailsInput = document.getElementById("service-details");
const customInput = document.getElementById("custom-service");

serviceCategory.addEventListener("change", () => {
    const category = serviceCategory.value;

    // Ховаємо обидва поля
    detailsGroup.hidden = true;
    customGroup.hidden = true;

    // Скидаємо їхню обов'язковість
    detailsInput.required = false;
    customInput.required = false;

    if (category === "custom") {
        customGroup.hidden = false;
        customInput.required = true;
    } else if (category !== "") {
        detailsGroup.hidden = false;
        detailsInput.required = true;
    }
});



const orderForm = document.getElementById("order-form");
const formMessage = document.getElementById("form-message");

orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(orderForm);

    const order = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        category: formData.get("category"),
        details: formData.get("details") || formData.get("custom")
    };

    console.log("Нова заявка:", order);

    formMessage.textContent =
        "Дякуємо! Вашу заявку підготовлено.";

    orderForm.reset();

    detailsGroup.hidden = true;
    customGroup.hidden = true;
});




const burger = document.getElementById("burger");
const navigation = document.getElementById("navigation");
const navLinks = document.querySelectorAll(".nav-item a");

if (burger && navigation) {

    // Відкрити / закрити меню
    burger.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");

        burger.classList.toggle("active", isOpen);
        burger.setAttribute("aria-expanded", String(isOpen));
        burger.setAttribute(
            "aria-label",
            isOpen ? "Закрити меню" : "Відкрити меню"
        );
    });

    // Закрити меню після переходу
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
            burger.classList.remove("active");
            burger.setAttribute("aria-expanded", "false");
            burger.setAttribute("aria-label", "Відкрити меню");
        });
    });

    // Закрити при натисканні поза меню
    document.addEventListener("click", (event) => {
        if (
            !navigation.contains(event.target) &&
            !burger.contains(event.target)
        ) {
            navigation.classList.remove("active");
            burger.classList.remove("active");
            burger.setAttribute("aria-expanded", "false");
            burger.setAttribute("aria-label", "Відкрити меню");
        }
    });

    // Закрити при переході на великий екран
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            navigation.classList.remove("active");
            burger.classList.remove("active");
            burger.setAttribute("aria-expanded", "false");
        }
    });
}
