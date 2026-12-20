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