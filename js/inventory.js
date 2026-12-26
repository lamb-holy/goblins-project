
// const inventoryToggle = document.getElementById("inventory-toggle");
// const inventory = document.getElementById("inventory");
// const inventoryClose = document.getElementById("inventory-close");
// const inventoryItems = document.getElementById("inventory-items");

// const heldItem = document.getElementById("held-item");
// const heldItemImage = heldItem.querySelector("img");
// const fixed = document.querySelector(".fixed");


// let itemOrigins = JSON.parse(
//     localStorage.getItem("goblin-item-origins") || "{}"
// );

// function saveItemOrigins() {
//     localStorage.setItem(
//         "goblin-item-origins",
//         JSON.stringify(itemOrigins)
//     );
// }

// const itemCatalog = {
//     bat: {
//         id: "bat",
//         name: "Бита",
//         description: "Замахуйся якнайсильніше!",
//         image: "images/bat.png"
//     },

//     potion: {
//         id: "potion",
//         name: "Підозріле зілля",
//         description: "Здається, це асоціюється в джина з відьмою.",
//         image: "images/potion.png"
//     },

//     broom: {
//         id: "broom",
//         name: "Відьомська мітла",
//         description: "Нею можна робити те саме, що й звичайною мітлою.",
//         image: "images/broom.png"
//     },

//     brush: {
//         id: "brush",
//         name: "Пензлик",
//         description: "Завжди мріяв(-ла) бути художником(-цею)!",
//         image: "images/brush.png"
//     },

//     feather: {
//         id: "feather",
//         name: "Пір'їнка",
//         description: "Апчхи!",
//         image: "images/feather.png"
//     }
// };

// function loadInventory() {
//     const savedItems = JSON.parse(
//         localStorage.getItem("goblin-inventory") || '["bat"]'
//     );

//     const uniqueItems = [...new Set(["bat", ...savedItems])];

//     return uniqueItems.filter(id => itemCatalog[id]);
// }

// let playerInventory = loadInventory();
// let equippedItem = null;

// function saveInventory() {
//     localStorage.setItem(
//         "goblin-inventory",
//         JSON.stringify(playerInventory)
//     );
// }

// function hideCollectedItems() {
//     document.querySelectorAll("[data-item]").forEach((element) => {
//         const itemId = element.dataset.item;

//         if (playerInventory.includes(itemId)) {
//             element.hidden = true;
//         } else {
//             element.hidden = false;
//         }
//     });
// }

// hideCollectedItems();

// function createInventoryItem(item) {
//     return `
//         <div class="inventory-item ${equippedItem === item.id ? "equipped" : ""}"
//              data-id="${item.id}">

//             <img src="${item.image}" alt="${item.name}">

//             <div class="inventory-item-info">
//                 <span class="inventory-item-name">
//                     ${item.name}
//                 </span>

//                 <span class="inventory-item-description">
//                     ${item.description}
//                 </span>
//             </div>

//             <button
//                 type="button"
//                 class="inventory-remove"
//                 data-remove="${item.id}"
//                 aria-label="Викинути ${item.name}"
//                 title="Викинути предмет"
//             >
//                 ${item.id === "bat" ? "<i class='bi bi-ban'></i>" : "<i class='bi bi-trash3'></i>"}
//             </button>

//         </div>
//     `;
// }

// function renderInventory() {
//     inventoryItems.innerHTML = playerInventory
//         .map(id => createInventoryItem(itemCatalog[id]))
//         .join("");
// }

// inventoryItems.addEventListener("click", (event) => {

//     const removeButton = event.target.closest(".inventory-remove");

//     if (removeButton) {
//         const itemId = removeButton.dataset.remove;
//         removeItem(itemId);
//         return;
//     }

//     const itemElement = event.target.closest(".inventory-item");

//     if (!itemElement) return;

//     const itemId = itemElement.dataset.id;

//     equipItem(itemId, event);
// });

// function equipItem(itemId, event) {
//     if (equippedItem === itemId) {
//         equippedItem = null;
//         heldItem.hidden = true;
//     } else {
//         equippedItem = itemId;

//         const item = itemCatalog[itemId];

//         heldItemImage.src = item.image;
//         heldItemImage.alt = item.name;
//         heldItem.hidden = false;

//         if (event) {
//             moveHeldItem(event.clientX, event.clientY);
//         }
//     }

//     renderInventory();
// }

// function moveHeldItem(x, y) {
//     heldItem.style.left = `${x}px`;
//     heldItem.style.top = `${y}px`;
// }

// document.addEventListener("pointermove", (event) => {
//     if (equippedItem) {
//         moveHeldItem(event.clientX, event.clientY);
//     }
// });

// function addItem(itemId, collectible) {
//     if (!itemCatalog[itemId]) {
//         console.warn("Такого предмета не існує:", itemId);
//         return;
//     }

//     if (playerInventory.includes(itemId)) {
//         return;
//     }

//     itemOrigins[itemId] = {
//         page: location.pathname,
//         spawnId: collectible.dataset.spawnId
//     };

//     playerInventory.push(itemId);

//     collectible.hidden = true;

//     saveInventory();
//     saveItemOrigins();
//     renderInventory();
// }

// function removeItem(itemId) {

//     if (itemId === "bat") return;

//     if (!playerInventory.includes(itemId)) return;

//     if (equippedItem === itemId) {
//         equippedItem = null;
//         heldItem.hidden = true;
//     }

//     const origin = itemOrigins[itemId];

//     if (origin && origin.page === location.pathname) {
//         const collectibles = document.querySelectorAll("[data-spawn-id]");

//         collectibles.forEach((element) => {
//             if (element.dataset.spawnId === origin.spawnId) {
//                 element.hidden = false;
//             }
//         });
//     }

//     playerInventory = playerInventory.filter(id => id !== itemId);

//     delete itemOrigins[itemId];

//     saveInventory();
//     saveItemOrigins();
//     renderInventory();
// }

// document.addEventListener("click", (event) => {
//     const collectible = event.target.closest("[data-item]");

//     if (!collectible) return;

//     const itemId = collectible.dataset.item;

//     if (playerInventory.includes(itemId)) return;

//     addItem(itemId, collectible);
// });

// saveInventory();
// renderInventory();




// function openInventory() {
//     fixed.classList.add("expanded");

//     inventory.classList.add("open");
//     inventory.inert = false;

//     inventoryToggle.setAttribute("aria-expanded", "true");
//     inventoryToggle.setAttribute("aria-label", "Закрити інвентар");
// }

// function closeInventory() {
//     inventory.classList.remove("open");
//     inventory.inert = true;

//     fixed.classList.remove("expanded");

//     inventoryToggle.setAttribute("aria-expanded", "false");
//     inventoryToggle.setAttribute("aria-label", "Відкрити інвентар");
// }

// inventoryToggle.addEventListener("click", () => {
//     if (inventory.classList.contains("open")) {
//         closeInventory();
//     } else {
//         openInventory();
//     }
// });

// inventoryClose.addEventListener("click", closeInventory);