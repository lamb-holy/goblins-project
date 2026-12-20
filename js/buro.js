const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

let products = [];
let currentCategory = "all";

// Завантаження каталогу
async function loadProducts() {
    try {
        const response = await fetch("apies/catalog.json");

        if (!response.ok) {
            throw new Error("Не вдалося завантажити каталог");
        }

        products = await response.json();

        renderProducts(products);

    } catch (error) {
        console.error(error);

        productsGrid.innerHTML = `
            <p class="catalog-error">
                На жаль, каталог тимчасово недоступний.
            </p>
        `;
    }
}

// Створення картки товару
function createProductCard(product) {
    return `
        <article class="product-card">
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                ${product.badge ? `
                    <span class="product-badge">
                        ${product.badge}
                    </span>
                ` : ""}
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-bottom">
                    <span class="product-price">
                        ${product.price.toLocaleString("uk-UA")} ₴
                    </span>

                    <a class="product-order" href="index.html#oformyty">Замовити</a>
                </div>
            </div>
        </article>
    `;
}

// Відображення товарів
function renderProducts(items) {
    if (items.length === 0) {
        productsGrid.innerHTML = `
            <p class="catalog-empty">
                У цій категорії поки нічого немає.
            </p>
        `;
        return;
    }

    productsGrid.innerHTML = items
        .map(createProductCard)
        .join("");
}

// Фільтрація
function filterProducts(category) {
    currentCategory = category;

    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    renderProducts(filteredProducts);
}

// Обробка кнопок фільтра
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts(button.dataset.category);
    });
});

// Запуск
loadProducts();