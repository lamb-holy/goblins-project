
/* =========================
   НАЛАШТУВАННЯ КАТАЛОГІВ
========================= */

const catalogs = [
    {
        url: "apies/animators.json",
        holder: ".animators-holder"
    },
    {
        url: "apies/teams.json",
        holder: ".teams-holder"
    },
    {
        url: "apies/masters.json",
        holder: ".masters-holder"
    },
    {
        url: "apies/parties.json",
        holder: ".parties-holder"
    }
];


// =========================
// ЕКРАНУВАННЯ HTML
// =========================

// Захищаємо HTML-розмітку від випадкового
// потрапляння спеціальних символів із JSON.

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
}


// =========================
// СТВОРЕННЯ КАРТКИ
// =========================

function createServiceCard(item) {
    const image = item.image
        ? `<img src="${escapeHTML(item.image)}"
                alt="${escapeHTML(item.name)}"
                loading="lazy">`
        : `<div class="custom-card-icon">
                <i class="bi bi-stars"></i>
           </div>`;

    return `
        <article class="service-card ${item.custom ? "custom-service-card" : ""}">
            ${image}

            <div class="service-card-content">
                <h3>${escapeHTML(item.name)}</h3>

                <p>${escapeHTML(item.description)}</p>

                ${item.price
                    ? `<p class="price">${escapeHTML(item.price)}</p>`
                    : ""
                }

                <button
                    type="button"
                    class="choose-service"
                    data-service="${escapeHTML(item.name)}"
                    data-custom="${item.custom ? "true" : "false"}">

                    Обрати
                </button>
            </div>
        </article>
    `;
}


// =========================
// СТВОРЕННЯ КАРУСЕЛІ
// =========================

function createCarousel(holder) {
    // Створюємо зовнішню обгортку
    const wrapper = document.createElement("div");
    wrapper.classList.add("carousel-wrapper");

    // Вставляємо обгортку перед контейнером карток
    holder.parentNode.insertBefore(wrapper, holder);

    // Переміщуємо контейнер всередину обгортки
    wrapper.appendChild(holder);

    holder.classList.add("carousel-track");

    // Додаємо стрілки
    wrapper.insertAdjacentHTML("afterbegin", `
        <button class="carousel-arrow carousel-prev"
                type="button"
                aria-label="Попередні елементи">
            <i class="bi bi-chevron-left"></i>
        </button>
    `);

    wrapper.insertAdjacentHTML("beforeend", `
        <button class="carousel-arrow carousel-next"
                type="button"
                aria-label="Наступні елементи">
            <i class="bi bi-chevron-right"></i>
        </button>
    `);

    const prevButton = wrapper.querySelector(".carousel-prev");
    const nextButton = wrapper.querySelector(".carousel-next");

    // Визначаємо відстань прокручування
    function getScrollDistance() {
        const card = holder.firstElementChild;

        if (!card) return 300;

        const gap = parseFloat(getComputedStyle(holder).gap) || 0;

        return card.getBoundingClientRect().width + gap;
    }

    // Перемикання
    prevButton.addEventListener("click", () => {
        holder.scrollBy({
            left: -getScrollDistance(),
            behavior: "smooth"
        });
    });

    nextButton.addEventListener("click", () => {
        holder.scrollBy({
            left: getScrollDistance(),
            behavior: "smooth"
        });
    });

    // Показуємо або приховуємо стрілки залежно від позиції
    function updateArrows() {
        const maxScroll = holder.scrollWidth - holder.clientWidth;

        prevButton.disabled = holder.scrollLeft <= 2;
        nextButton.disabled = holder.scrollLeft >= maxScroll - 2;

        // Якщо всі картки поміщаються, стрілки не потрібні
        const hasOverflow = maxScroll > 2;

        prevButton.hidden = !hasOverflow;
        nextButton.hidden = !hasOverflow;
    }

    holder.addEventListener("scroll", updateArrows);

    window.addEventListener("resize", updateArrows);

    // Чекаємо, поки картки будуть додані
    requestAnimationFrame(updateArrows);
}


// =========================
// ЗАВАНТАЖЕННЯ КАТАЛОГУ
// =========================

async function loadCatalog(url, holderSelector) {
    const holder = document.querySelector(holderSelector);

    if (!holder) return;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const items = await response.json();

        holder.innerHTML = items
            .map(item => createServiceCard(item))
            .join("");

        // Обробник кнопок через делегування подій
        holder.addEventListener("click", event => {
            const button = event.target.closest(".choose-service");

            if (!button) return;

            const item = {
                name: button.dataset.service,
                custom: button.dataset.custom === "true"
            };

            selectService(item);
        });

        // Перетворюємо контейнер на карусель
        createCarousel(holder);

    } catch (error) {
        console.error(`Помилка завантаження ${url}:`, error);

        holder.innerHTML = `
            <p class="catalog-error">
                Не вдалося завантажити каталог.
                Спробуйте пізніше.
            </p>
        `;
    }
}


// =========================
// ВИБІР ПОСЛУГИ
// =========================

function selectService(item) {
    const serviceCategory = document.getElementById("service-category");
    const detailsInput = document.getElementById("service-details");
    const form = document.getElementById("order-form");

    if (!serviceCategory || !detailsInput || !form) return;

    // Обираємо категорію "Свята й події"
    serviceCategory.value = "events";

    // Запускаємо наявну логіку форми
    serviceCategory.dispatchEvent(new Event("change"));

    // Заповнюємо поле послуги
    if (item.custom) {
        detailsInput.value = "";
        detailsInput.placeholder =
            "Опишіть вашу ідею: тематику, формат, бажані розваги та побажання...";
    } else {
        detailsInput.value = item.name;
        detailsInput.placeholder =
            "Перерахуйте послуги, які бажаєте замовити...";
    }

    // Переходимо до форми
    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // Фокусуємо поле
    setTimeout(() => {
        detailsInput.focus({ preventScroll: true });
    }, 500);
}


// =========================
// ГАЛЕРЕЯ
// =========================

async function loadGallery() {
    const holder = document.querySelector(".galery-holder");
    if (!holder) return;

    try {
        const response = await fetch("apies/galery.json");
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const images = await response.json();

        holder.innerHTML = images.map(item => `
            <div class="gallery-item">
                <img
                    src="${escapeHTML(item.image)}"
                    alt="${escapeHTML(item.alt || "Результат нашої роботи")}"
                    loading="lazy">

                <p class="gallery-description">
                    ${escapeHTML(item.alt || "")}
                </p>
            </div>
        `).join("");

        createCarousel(holder);

    } catch (error) {
        console.error("Помилка завантаження галереї:", error);

        holder.innerHTML = `
            <p class="catalog-error">
                Не вдалося завантажити галерею.
            </p>
        `;
    }
}


// =========================
// ЗАПУСК УСІХ КАТАЛОГІВ
// =========================

catalogs.forEach(catalog => {
    loadCatalog(catalog.url, catalog.holder);
});

loadGallery();
