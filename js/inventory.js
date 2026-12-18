
const inventoryToggle = document.getElementById("inventory-toggle");
const inventory = document.getElementById("inventory");
const inventoryClose = document.getElementById("inventory-close");
const inventoryItems = document.getElementById("inventory-items");

const heldItem = document.getElementById("held-item");
const heldItemImage = heldItem.querySelector("img");
const fixed = document.querySelector(".fixed");


let itemOrigins = JSON.parse(
    localStorage.getItem("goblin-item-origins") || "{}"
);

function saveItemOrigins() {
    localStorage.setItem(
        "goblin-item-origins",
        JSON.stringify(itemOrigins)
    );
}

// Каталог усіх можливих предметів
const itemCatalog = {
    bat: {
        id: "bat",
        name: "Бита",
        description: "Замахуйся якнайсильніше!",
        image: "images/bat.png"
    },

    potion: {
        id: "potion",
        name: "Підозріле зілля",
        description: "Здається, це асоціюється в джина з відьмою.",
        image: "images/potion.png"
    },

    broom: {
        id: "broom",
        name: "Відьомська мітла",
        description: "Нею можна робити те саме, що й звичайною мітлою.",
        image: "images/broom.png"
    },

    brush: {
        id: "brush",
        name: "Пензлик",
        description: "Завжди мріяв(-ла) бути художником(-цею)!",
        image: "images/brush.png"
    },

    feather: {
        id: "feather",
        name: "Пір'їнка",
        description: "Хахахахаха!",
        image: "images/feather.png"
    }
};

// Завантажуємо знайдені предмети
function loadInventory() {
    const savedItems = JSON.parse(
        localStorage.getItem("goblin-inventory") || '["bat"]'
    );

    // Бита завжди має бути в інвентарі
    const uniqueItems = [...new Set(["bat", ...savedItems])];

    return uniqueItems.filter(id => itemCatalog[id]);
}

let playerInventory = loadInventory();
let equippedItem = null;

// Зберігаємо інвентар
function saveInventory() {
    localStorage.setItem(
        "goblin-inventory",
        JSON.stringify(playerInventory)
    );
}

// Приховуємо вже зібрані предмети після завантаження сторінки
function hideCollectedItems() {
    document.querySelectorAll("[data-item]").forEach((element) => {
        const itemId = element.dataset.item;

        if (playerInventory.includes(itemId)) {
            element.hidden = true;
        } else {
            element.hidden = false;
        }
    });
}

hideCollectedItems();

// Створюємо картку предмета
function createInventoryItem(item) {
    return `
        <div class="inventory-item ${equippedItem === item.id ? "equipped" : ""}"
             data-id="${item.id}">

            <img src="${item.image}" alt="${item.name}">

            <div class="inventory-item-info">
                <span class="inventory-item-name">
                    ${item.name}
                </span>

                <span class="inventory-item-description">
                    ${item.description}
                </span>
            </div>

            <button
                type="button"
                class="inventory-remove"
                data-remove="${item.id}"
                aria-label="Викинути ${item.name}"
                title="Викинути предмет"
            >
                ${item.id === "bat" ? "<i class='bi bi-ban'></i>" : "<i class='bi bi-trash3'></i>"}
            </button>

        </div>
    `;
}

// Оновлюємо відображення інвентаря
function renderInventory() {
    inventoryItems.innerHTML = playerInventory
        .map(id => createInventoryItem(itemCatalog[id]))
        .join("");
}

inventoryItems.addEventListener("click", (event) => {

    // Натискання на кошик
    const removeButton = event.target.closest(".inventory-remove");

    if (removeButton) {
        const itemId = removeButton.dataset.remove;
        removeItem(itemId);
        return;
    }

    // Натискання на картку
    const itemElement = event.target.closest(".inventory-item");

    if (!itemElement) return;

    const itemId = itemElement.dataset.id;

    equipItem(itemId, event);
});

// Взяти предмет у руку
function equipItem(itemId, event) {
    if (equippedItem === itemId) {
        equippedItem = null;
        heldItem.hidden = true;
    } else {
        equippedItem = itemId;

        const item = itemCatalog[itemId];

        heldItemImage.src = item.image;
        heldItemImage.alt = item.name;
        heldItem.hidden = false;

        // Початкове положення біля натиснутого предмета
        if (event) {
            moveHeldItem(event.clientX, event.clientY);
        }
    }

    renderInventory();
}

// Переміщення предмета за курсором
function moveHeldItem(x, y) {
    heldItem.style.left = `${x}px`;
    heldItem.style.top = `${y}px`;
}

document.addEventListener("pointermove", (event) => {
    if (equippedItem) {
        moveHeldItem(event.clientX, event.clientY);
    }
});

// Додати новий предмет
function addItem(itemId, collectible) {
    if (!itemCatalog[itemId]) {
        console.warn("Такого предмета не існує:", itemId);
        return;
    }

    if (playerInventory.includes(itemId)) {
        return;
    }

    // Запам'ятовуємо місце знахідки
    itemOrigins[itemId] = {
        page: location.pathname,
        spawnId: collectible.dataset.spawnId
    };

    // Додаємо предмет
    playerInventory.push(itemId);

    // Приховуємо його на сторінці
    collectible.hidden = true;

    saveInventory();
    saveItemOrigins();
    renderInventory();
}

function removeItem(itemId) {

    // Біту не можна викинути
    if (itemId === "bat") return;

    // Перевіряємо, чи предмет є в інвентарі
    if (!playerInventory.includes(itemId)) return;

    // Якщо предмет був у руці, прибираємо його
    if (equippedItem === itemId) {
        equippedItem = null;
        heldItem.hidden = true;
    }

    // Знаходимо місце, де предмет був знайдений
    const origin = itemOrigins[itemId];

    if (origin && origin.page === location.pathname) {
        const collectibles = document.querySelectorAll("[data-spawn-id]");

        collectibles.forEach((element) => {
            if (element.dataset.spawnId === origin.spawnId) {
                element.hidden = false;
            }
        });
    }

    // Видаляємо предмет з інвентаря
    playerInventory = playerInventory.filter(id => id !== itemId);

    // Забуваємо його попереднє місце
    delete itemOrigins[itemId];

    saveInventory();
    saveItemOrigins();
    renderInventory();
}

// Пошук і збирання предметів на сторінці
document.addEventListener("click", (event) => {
    const collectible = event.target.closest("[data-item]");

    if (!collectible) return;

    const itemId = collectible.dataset.item;

    if (playerInventory.includes(itemId)) return;

    addItem(itemId, collectible);
});

// Початкове відображення
saveInventory();
renderInventory();




function openInventory() {
    fixed.classList.add("expanded");

    inventory.classList.add("open");
    inventory.inert = false;

    inventoryToggle.setAttribute("aria-expanded", "true");
    inventoryToggle.setAttribute("aria-label", "Закрити інвентар");
}

function closeInventory() {
    inventory.classList.remove("open");
    inventory.inert = true;

    fixed.classList.remove("expanded");

    inventoryToggle.setAttribute("aria-expanded", "false");
    inventoryToggle.setAttribute("aria-label", "Відкрити інвентар");
}

inventoryToggle.addEventListener("click", () => {
    if (inventory.classList.contains("open")) {
        closeInventory();
    } else {
        openInventory();
    }
});

inventoryClose.addEventListener("click", closeInventory);