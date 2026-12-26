
// INVENTORY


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
        description: "Апчхи!",
        image: "images/feather.png"
    }
};

function loadInventory() {
    const savedItems = JSON.parse(
        localStorage.getItem("goblin-inventory") || '["bat"]'
    );

    const uniqueItems = [...new Set(["bat", ...savedItems])];

    return uniqueItems.filter(id => itemCatalog[id]);
}

let playerInventory = loadInventory();
let equippedItem = null;

function saveInventory() {
    localStorage.setItem(
        "goblin-inventory",
        JSON.stringify(playerInventory)
    );
}

function hideCollectedItems() {
    document.querySelectorAll("[data-item]").forEach((element) => {
        const itemId = element.dataset.item;

        if (playerInventory.includes(itemId)) {
            element.hidden = true;
        } else if (element.dataset.requiresSpawn !== "true") {
            element.hidden = false;
        }
    });
}

hideCollectedItems();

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

function renderInventory() {
    inventoryItems.innerHTML = playerInventory
        .map(id => createInventoryItem(itemCatalog[id]))
        .join("");
}

inventoryItems.addEventListener("click", (event) => {

    const removeButton = event.target.closest(".inventory-remove");

    if (removeButton) {
        const itemId = removeButton.dataset.remove;
        removeItem(itemId);
        return;
    }

    const itemElement = event.target.closest(".inventory-item");

    if (!itemElement) return;

    const itemId = itemElement.dataset.id;

    equipItem(itemId, event);
});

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

        if (event) {
            moveHeldItem(event.clientX, event.clientY);
        }
    }

    renderInventory();
}

function moveHeldItem(x, y) {
    heldItem.style.left = `${x}px`;
    heldItem.style.top = `${y}px`;
}

document.addEventListener("pointermove", (event) => {
    if (equippedItem) {
        moveHeldItem(event.clientX, event.clientY);
    }
});

function addItem(itemId, collectible) {
    if (!itemCatalog[itemId]) {
        console.warn("Такого предмета не існує:", itemId);
        return;
    }

    if (playerInventory.includes(itemId)) {
        return;
    }

    itemOrigins[itemId] = {
        page: location.pathname,
        spawnId: collectible.dataset.spawnId
    };

    playerInventory.push(itemId);

    collectible.hidden = true;

    saveInventory();
    saveItemOrigins();
    renderInventory();
}

function removeItem(itemId) {

    if (itemId === "bat") return;

    if (!playerInventory.includes(itemId)) return;

    if (equippedItem === itemId) {
        equippedItem = null;
        heldItem.hidden = true;
    }

    const origin = itemOrigins[itemId];

    if (origin && origin.page === location.pathname) {
        const collectibles = document.querySelectorAll("[data-spawn-id]");

        collectibles.forEach((element) => {
            if (element.dataset.spawnId === origin.spawnId) {
                element.hidden = false;
            }
        });
    }

    playerInventory = playerInventory.filter(id => id !== itemId);

    delete itemOrigins[itemId];

    saveInventory();
    saveItemOrigins();
    renderInventory();
}

document.addEventListener("click", (event) => {
    const collectible = event.target.closest("[data-item]");

    if (!collectible) return;

    const itemId = collectible.dataset.item;

    if (playerInventory.includes(itemId)) return;

    addItem(itemId, collectible);
});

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






// GOBLINS

const totalGoblins = 20;

const goblinsFoundDisplay = document.getElementById("goblins-found");
const goblinsTotalDisplay = document.getElementById("goblins-total");

function loadGoblins() {
    return JSON.parse(
        localStorage.getItem("found-goblins") || "[]"
    );
}

let foundGoblins = loadGoblins();

function saveGoblins() {
    localStorage.setItem(
        "found-goblins",
        JSON.stringify(foundGoblins)
    );
}

function renderGoblinCounter() {
    if (!goblinsFoundDisplay || !goblinsTotalDisplay) return;

    goblinsFoundDisplay.textContent = foundGoblins.length;
    goblinsTotalDisplay.textContent = totalGoblins;
}

function findGoblin(goblin) {
    if (equippedItem !== "bat") return;

    const goblinId = goblin.dataset.goblin;

    if (foundGoblins.includes(goblinId)) return;

    foundGoblins.push(goblinId);

    saveGoblins();
    renderGoblinCounter();

    goblin.hidden = true;
}

function resetGoblins() {
    foundGoblins = [];
    saveGoblins();

    document.querySelectorAll("[data-goblin]").forEach((goblin) => {
        goblin.hidden = false;
    });

    renderGoblinCounter();
}

document.addEventListener("click", (event) => {
    const goblin = event.target.closest("[data-goblin]");

    if (!goblin) return;

    findGoblin(goblin);
});

function hideFoundGoblins() {
    document.querySelectorAll("[data-goblin]").forEach((goblin) => {
        goblin.hidden = foundGoblins.includes(goblin.dataset.goblin);
    });
}

hideFoundGoblins();
renderGoblinCounter();


const resetButton = document.getElementById("reset-goblins");

function resetGoblins() {
    foundGoblins = [];

    saveGoblins();

    document.querySelectorAll("[data-goblin]").forEach((goblin) => {
        goblin.hidden = false;
    });

    renderGoblinCounter();
}

if (resetButton) {
    resetButton.addEventListener("click", () => {
        const confirmation = confirm(
            "Ви впевнені, що хочете повернути всіх гоблінів?"
        );

        if (confirmation) {
            resetGoblins();
        }
    });
}





// GENIE
const lamp = document.querySelector(".urn-lamp");
const genie = document.querySelector(".genie");

let rubCount = 0;
let distance = 0;
let lastX = null;
let lastY = null;

const rubDistance = 100;
const requiredRubs = 5;

lamp.addEventListener("pointermove", (event) => {
    if (genie.hidden === false) return;

    if (lastX !== null && lastY !== null) {
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;

        distance += Math.sqrt(dx * dx + dy * dy);

        if (distance >= rubDistance) {
            rubCount++;
            distance = 0;

            console.log(`Потирання лампи: ${rubCount}`);

            if (rubCount >= requiredRubs) {
                genie.hidden = false;
            }
        }
    }

    lastX = event.clientX;
    lastY = event.clientY;
});

lamp.addEventListener("pointerleave", () => {
    lastX = null;
    lastY = null;
    distance = 0;
});