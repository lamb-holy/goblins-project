// import "./theme.js"


// HEADER

const burger = document.getElementById("burger");
const navigation = document.getElementById("navigation");
const navLinks = document.querySelectorAll(".nav-item a");

if (burger && navigation) {

    burger.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");

        burger.classList.toggle("active", isOpen);
        burger.setAttribute("aria-expanded", String(isOpen));
        burger.setAttribute(
            "aria-label",
            isOpen ? "Закрити меню" : "Відкрити меню"
        );
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
            burger.classList.remove("active");
            burger.setAttribute("aria-expanded", "false");
            burger.setAttribute("aria-label", "Відкрити меню");
        });
    });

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

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            navigation.classList.remove("active");
            burger.classList.remove("active");
            burger.setAttribute("aria-expanded", "false");
        }
    });
}



// ФОРМА

const serviceCategory = document.getElementById("service-category");

const detailsGroup = document.getElementById("details-group");
const customGroup = document.getElementById("custom-group");
const entityGroup = document.getElementById("entity-group");
const entityCustomGroup = document.getElementById("entity-custom-group");

const detailsInput = document.getElementById("service-details");
const customInput = document.getElementById("custom-service");
const entitySelect = document.getElementById("entity-select");
const entityCustomInput = document.getElementById("entity-custom");


// Показ потрібних полів залежно від категорії
serviceCategory.addEventListener("change", () => {
    const category = serviceCategory.value;

    // Приховуємо всі умовні блоки
    detailsGroup.hidden = true;
    customGroup.hidden = true;
    entityGroup.hidden = true;
    entityCustomGroup.hidden = true;

    // Скидаємо required
    detailsInput.required = false;
    customInput.required = false;
    entitySelect.required = false;
    entityCustomInput.required = false;

    // Потойбічні послуги
    if (category === "otherworldly") {
        detailsGroup.hidden = false;
        entityGroup.hidden = false;

        detailsInput.required = true;
        entitySelect.required = true;
    }

    // Власна категорія
    else if (category === "custom") {
        customGroup.hidden = false;
        customInput.required = true;
    }

    // Поховальні послуги або свята
    else if (category !== "") {
        detailsGroup.hidden = false;
        detailsInput.required = true;
    }

    // Скидаємо попередній вибір сутності
    entitySelect.value = "";
    entityCustomInput.value = "";
});


// Обробка вибору сутності
entitySelect.addEventListener("change", () => {
    const entity = entitySelect.value;

    if (entity === "other") {
        entityCustomGroup.hidden = false;
        entityCustomInput.required = true;
    } else {
        entityCustomGroup.hidden = true;
        entityCustomInput.required = false;
        entityCustomInput.value = "";
    }
});


// Обробка форми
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
        details: formData.get("details"),
        entity: formData.get("entity"),
        entityCustom: formData.get("entityCustom")
    };

    console.log("Нова заявка:", order);

    formMessage.textContent =
        "Дякуємо! Вашу заявку відправлено.";

    orderForm.reset();

    detailsInput.placeholder =
    "Перерахуйте послуги, які бажаєте замовити...";

    detailsGroup.hidden = true;
    customGroup.hidden = true;
    entityGroup.hidden = true;
    entityCustomGroup.hidden = true;
});

orderForm.addEventListener("input", () => {
    formMessage.textContent = "";
});