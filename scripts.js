/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */

const clothesByCategory = {
  top: [
    {
      id: 1,
      name: "White Tee",
      colors: ["white"],
      seasons: ["spring", "summer"],
      filePath: "assets/clothes/white_tee.webp",
    },
    {
      id: 2,
      name: "Mickey Tee",
      colors: ["white", "red", "black"],
      seasons: ["spring", "summer"],
      filePath: "assets/clothes/mickey_tee.webp",
    },
    {
      id: 3,
      name: "Black Tank",
      colors: ["black"],
      seasons: ["summer"],
      filePath: "assets/clothes/black_tank.webp",
    },
    {
      id: 4,
      name: "Gray Tank",
      colors: ["gray"],
      seasons: ["summer"],
      filePath: "assets/clothes/gray_tank.webp",
    },
    {
      id: 5,
      name: "White Shirt",
      colors: ["white"],
      seasons: ["spring", "fall"],
      filePath: "assets/clothes/white_shirt.webp",
    },
    {
      id: 6,
      name: "Brown Tee",
      colors: ["brown"],
      seasons: ["spring", "summer", "fall"],
      filePath: "assets/clothes/brown_tee.webp",
    },
    {
      id: 7,
      name: "Gray Tee",
      colors: ["gray"],
      seasons: ["spring", "summer"],
      filePath: "assets/clothes/gray_tee.webp",
    },
    {
      id: 8,
      name: "Green Tee",
      colors: ["green"],
      seasons: ["spring", "summer"],
      filePath: "assets/clothes/green_tee.webp",
    },
    {
      id: 9,
      name: "Orange Tee",
      colors: ["orange"],
      seasons: ["summer"],
      filePath: "assets/clothes/orange_tee.webp",
    },
    {
      id: 10,
      name: "Tan Tee",
      colors: ["tan"],
      seasons: ["summer"],
      filePath: "assets/clothes/tan_tee.webp",
    },
    {
      id: 11,
      name: "Gray Shirt",
      colors: ["gray"],
      seasons: ["spring", "fall"],
      filePath: "assets/clothes/gray_shirt.webp",
    },
    {
      id: 12,
      name: "Red Coke Sweater",
      colors: ["red"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/red_coke_sweater.webp",
    },
  ],
  layer: [
    {
      id: 13,
      name: "Brown Jacket",
      colors: ["brown"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/brown_jacket.webp",
    },
    {
      id: 14,
      name: "Navy Jacket",
      colors: ["navy"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/navy_jacket.webp",
    },
    {
      id: 15,
      name: "White Zipper Jacket",
      colors: ["white"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/white_zipper_jacket.webp",
    },
    {
      id: 16,
      name: "Gray Disney Zip Jacket",
      colors: ["gray", "yellow"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/gray_disney_zip_jacket.webp",
    },
    {
      id: 17,
      name: "Plaid Jacket",
      colors: ["red", "orange"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/plaid_jacket.webp",
    },
    {
      id: 18,
      name: "Red Plaid Jacket",
      colors: ["red"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/red_plaid_jacket.webp",
    },
    {
      id: 19,
      name: "Yellow Plaid Jacket",
      colors: ["yellow"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/yellow_plaid_jacket.webp",
    },
  ],
  glasses: [
    {
      id: 20,
      name: "Black Glasses",
      colors: ["black"],
      seasons: ["spring", "summer", "fall", "winter"],
      filePath: "assets/clothes/black_glasses.webp",
    },
    {
      id: 21,
      name: "Clear Glasses",
      colors: ["clear"],
      seasons: ["spring", "summer", "fall", "winter"],
      filePath: "assets/clothes/clear_glasses.webp",
    },
    {
      id: 22,
      name: "Sunglasses",
      colors: ["black"],
      seasons: ["spring", "summer"],
      filePath: "assets/clothes/sunglasses.webp",
    },
  ],
  watch: [
    {
      id: 23,
      name: "Metal Watch",
      colors: ["silver", "black"],
      seasons: ["spring", "summer", "fall", "winter"],
      filePath: "assets/clothes/metal_watch.webp",
    },
    {
      id: 24,
      name: "White Watch",
      colors: ["white"],
      seasons: ["spring", "summer", "fall", "winter"],
      filePath: "assets/clothes/white_watch.webp",
    },
  ],
  bottom: [
    {
      id: 25,
      name: "Black Pants",
      colors: ["black"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/black_pants.webp",
    },
    {
      id: 26,
      name: "Gray Jeans",
      colors: ["gray"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/gray_jeans.webp",
    },
    {
      id: 27,
      name: "Gym Shorts",
      colors: ["navy"],
      seasons: ["summer"],
      filePath: "assets/clothes/gym_shorts.webp",
    },
    {
      id: 28,
      name: "Tan Shorts",
      colors: ["tan"],
      seasons: ["summer"],
      filePath: "assets/clothes/tan_shorts.webp",
    },
    {
      id: 29,
      name: "White Cargo",
      colors: ["white"],
      seasons: ["spring", "summer"],
      filePath: "assets/clothes/white_cargo.webp",
    },
    {
      id: 30,
      name: "Navy Sweats",
      colors: ["navy"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/navy_sweats.webp",
    },
    {
      id: 33,
      name: "Brown Barrel Pants",
      colors: ["brown"],
      seasons: ["spring", "summer", "fall"],
      filePath: "assets/clothes/brown_barrel.webp",
    },
  ],
  accessory: [
    {
      id: 31,
      name: "Sidechain",
      colors: ["silver", "gray"],
      seasons: ["spring", "summer", "fall", "winter"],
      filePath: "assets/clothes/sidechain.webp",
    },
    {
      id: 32,
      name: "Carabiner",
      colors: ["silver", "green"],
      seasons: ["spring", "summer", "fall", "winter"],
      filePath: "assets/clothes/carabiner.webp",
    },
  ],
  shoe: [
    {
      id: 34,
      name: "Black Boots",
      colors: ["black"],
      seasons: ["fall", "winter"],
      filePath: "assets/clothes/black_boots.webp",
    },
    {
      id: 35,
      name: "Converse Hi Tops",
      colors: ["black", "white"],
      seasons: ["spring", "summer", "fall"],
      filePath: "assets/clothes/converse_hitops.webp",
    },
    {
      id: 36,
      name: "Gobstompers Low Top",
      colors: ["gray", "yellow", "red", "orange"],
      seasons: ["spring", "summer", "fall"],
      filePath: "assets/clothes/mschf_gobstompers_gray_lowtop.webp",
    },
    {
      id: 37,
      name: "Red Jordans",
      colors: ["red", "black"],
      seasons: ["spring", "summer", "fall"],
      filePath: "assets/clothes/red_jordans.webp",
    },
  ],
};

const defaultSeasonByCategory = {
  top: ["spring", "summer", "fall"],
  layer: ["fall", "winter"],
  glasses: ["spring", "summer"],
  watch: ["spring", "summer", "fall", "winter"],
  bottom: ["spring", "summer", "fall", "winter"],
  accessory: ["spring", "summer", "fall", "winter"],
  shoe: ["spring", "summer", "fall", "winter"],
};

const allItems = flattenClothes(clothesByCategory);
const itemById = makeItemLookup(allItems);
let visibleItems = shuffleItems(copyArray(allItems));
let selectedItemId = null;
let draggedPlannerItem = null;
let droppedOnDayCell = false;
let draggingFromPlanner = false;
const activeFilters = {
  color: "all",
  type: "all",
  season: "all",
};

function flattenClothes(data) {
  const flatItems = [];
  for (const category in data) {
    if (!Object.prototype.hasOwnProperty.call(data, category)) continue;
    const items = data[category];

    for (let j = 0; j < items.length; j++) {
      const item = items[j];
      const nextItem = {
        id: item.id,
        name: item.name,
        colors: item.colors,
        seasons: item.seasons || defaultSeasonByCategory[category],
        filePath: item.filePath,
        category: category,
      };
      flatItems.push(nextItem);
    }
  }

  return flatItems;
}

function makeItemLookup(items) {
  const lookup = {};
  for (let i = 0; i < items.length; i++) {
    lookup[items[i].id] = items[i];
  }
  return lookup;
}

function copyArray(items) {
  const copiedItems = [];
  for (let i = 0; i < items.length; i++) {
    copiedItems.push(items[i]);
  }
  return copiedItems;
}

function addOptionsToSelect(select, values, allLabel) {
  select.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = allLabel;
  select.appendChild(allOption);

  for (let i = 0; i < values.length; i++) {
    const option = document.createElement("option");
    option.value = values[i];
    option.textContent =
      values[i][0].toUpperCase() + values[i].substring(1);
    select.appendChild(option);
  }
}

function uniqueSorted(values) {
  return [...new Set(values)].sort();
}

function collectAllColors(items) {
  const allColors = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items[i].colors.length; j++) {
      allColors.push(items[i].colors[j]);
    }
  }
  return allColors;
}

function collectAllTypes(items) {
  const allTypes = [];
  for (let i = 0; i < items.length; i++) {
    allTypes.push(items[i].category);
  }
  return allTypes;
}

function collectAllSeasons(items) {
  const allSeasons = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items[i].seasons.length; j++) {
      allSeasons.push(items[i].seasons[j]);
    }
  }
  return allSeasons;
}

function shuffleItems(items) {
  const copy = copyArray(items);

  for (let i = copy.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[randomIndex];
    copy[randomIndex] = temp;
  }

  return copy;
}

function setupFilters() {
  const colorFilter = document.getElementById("color-filter");
  const typeFilter = document.getElementById("type-filter");
  const seasonFilter = document.getElementById("season-filter");

  const colors = uniqueSorted(collectAllColors(allItems));
  const types = uniqueSorted(collectAllTypes(allItems));
  const seasons = uniqueSorted(collectAllSeasons(allItems));

  addOptionsToSelect(colorFilter, colors, "All Colors");
  addOptionsToSelect(typeFilter, types, "All Types");
  addOptionsToSelect(seasonFilter, seasons, "All Seasons");

  colorFilter.addEventListener("change", (event) => {
    activeFilters.color = event.target.value;
    applyFilters();
  });

  typeFilter.addEventListener("change", (event) => {
    activeFilters.type = event.target.value;
    applyFilters();
  });

  seasonFilter.addEventListener("change", (event) => {
    activeFilters.season = event.target.value;
    applyFilters();
  });
}

function applyFilters() {
  const filteredItems = [];

  for (let i = 0; i < allItems.length; i++) {
    const item = allItems[i];

    const colorMatch =
      activeFilters.color === "all" || item.colors.includes(activeFilters.color);
    const typeMatch =
      activeFilters.type === "all" || item.category === activeFilters.type;
    const seasonMatch =
      activeFilters.season === "all" ||
      item.seasons.includes(activeFilters.season);

    if (colorMatch && typeMatch && seasonMatch) {
      filteredItems.push(item);
    }
  }

  visibleItems = shuffleItems(filteredItems);

  showCards();
}

function showCards() {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card");

  for (let i = 0; i < visibleItems.length; i++) {
    const item = visibleItems[i];
    const nextCard = templateCard.cloneNode(true);
    editCardContent(nextCard, item);
    cardContainer.appendChild(nextCard);
  }
}

function editCardContent(card, item) {
  card.style.display = "block";
  card.classList.add("clothing-card");
  card.dataset.itemId = String(item.id);
  card.draggable = true;

  const cardHeader = card.querySelector("h2");
  cardHeader.textContent = item.name;

  const cardImage = card.querySelector("img");
  cardImage.src = item.filePath;
  cardImage.alt = item.name;
  cardImage.title = item.name;
  cardImage.loading = "lazy";
  cardImage.decoding = "async";

  card.addEventListener("dragstart", (event) => {
    draggingFromPlanner = false;
    event.dataTransfer.setData("text/plain", String(item.id));
    event.dataTransfer.effectAllowed = "copy";


    // I did not know how to do preview images, so citing this source
    // https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API
    // https://developer.mozilla.org/en-US/docs/Web/API/DataTransfer/setDragImage
    const previewImage = new Image();
    previewImage.src = item.filePath;
    previewImage.className = "drag-preview-image";
    previewImage.style.width = "170px";
    previewImage.style.height = "170px";
    previewImage.style.objectFit = "cover";
    previewImage.style.borderRadius = "8px";
    previewImage.style.position = "fixed";
    previewImage.style.top = "-1000px";
    previewImage.style.left = "-1000px";

    document.body.appendChild(previewImage);
    event.dataTransfer.setDragImage(previewImage, 85, 85);

    card.addEventListener(
      "dragend",
      () => {
        previewImage.remove();
      },
      { once: true },
    );
  });

  card.addEventListener("click", () => {
    selectedItemId = item.id;
    updateSelectedCardState();
  });
}

function updateSelectedCardState() {
  const cards = document.querySelectorAll(".clothing-card");
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const isSelected = Number(card.dataset.itemId) === selectedItemId;
    card.classList.toggle("is-selected", isSelected);
  }
}

function createPlannerItem(item) {
  const plannerItem = document.createElement("div");
  plannerItem.className = "planner-item planner-" + item.category;
  plannerItem.dataset.itemId = String(item.id);
  plannerItem.dataset.category = item.category;
  plannerItem.draggable = true;

  const plannerImage = document.createElement("img");
  plannerImage.src = item.filePath;
  plannerImage.alt = item.name;
  plannerImage.title = item.name;

  const removeButton = document.createElement("button");
  removeButton.className = "planner-remove-x";
  removeButton.type = "button";
  removeButton.textContent = "X";
  removeButton.setAttribute("aria-label", "Remove item");
  removeButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const dayCell = plannerItem.closest(".day-cell");
    plannerItem.remove();
    if (dayCell) updateAccessorySlots(dayCell);
  });

  plannerItem.appendChild(plannerImage);
  plannerItem.appendChild(removeButton);

  plannerItem.addEventListener("dragstart", (event) => {
    draggedPlannerItem = plannerItem;
    droppedOnDayCell = false;
    draggingFromPlanner = true;
    event.dataTransfer.setData("text/plain", String(item.id));
    event.dataTransfer.effectAllowed = "move";
    setTimeout(() => {
      plannerItem.classList.add("is-lifted");
    }, 0);

    const previewImage = new Image();
    previewImage.src = item.filePath;
    previewImage.style.width = "170px";
    previewImage.style.height = "170px";
    previewImage.style.objectFit = "cover";
    previewImage.style.borderRadius = "8px";
    previewImage.style.position = "fixed";
    previewImage.style.top = "-1000px";
    previewImage.style.left = "-1000px";

    document.body.appendChild(previewImage);
    event.dataTransfer.setDragImage(previewImage, 85, 85);

    plannerItem.addEventListener(
      "dragend",
      () => {
        previewImage.remove();
      },
      { once: true },
    );
  });

  plannerItem.addEventListener("dragend", () => {
    if (draggedPlannerItem === plannerItem && !droppedOnDayCell) {
      plannerItem.remove();
    } else {
      plannerItem.classList.remove("is-lifted");
    }
    draggedPlannerItem = null;
    droppedOnDayCell = false;
    draggingFromPlanner = false;
  });

  return plannerItem;
}

function updateAccessorySlots(dayCell) {
  const accessories = dayCell.querySelectorAll(".planner-accessory");
  for (let i = 0; i < accessories.length; i++) {
    accessories[i].dataset.accessorySlot = String(i + 1);
  }
}

function canAddItemToDayCell(dayCell, item, ignoreElement) {
  const existingItems = dayCell.querySelectorAll(".planner-item");
  let accessoryCount = 0;

  for (let i = 0; i < existingItems.length; i++) {
    if (existingItems[i] === ignoreElement) continue;

    const existingId = Number(existingItems[i].dataset.itemId);
    const existingCategory = existingItems[i].dataset.category;

    if (existingCategory === "accessory") {
      accessoryCount++;
    }

    if (existingCategory === item.category && item.category !== "accessory") {
      alert(
        "You already added a " +
          item.category +
          " for this day. Remove it first to replace it.",
      );
      return;
    }

    if (existingId === item.id) {
      alert("That exact item is already in this day.");
      return false;
    }
  }

  if (item.category === "accessory" && accessoryCount >= 2) {
    alert("You can only add up to 2 accessories for one day.");
    return false;
  }

  return true;
}

function addItemToDayCell(dayCell, itemId) {
  const item = itemById[itemId];
  if (!item) return;

  if (!canAddItemToDayCell(dayCell, item, null)) return;

  const nextItem = createPlannerItem(item);
  dayCell.appendChild(nextItem);
  updateAccessorySlots(dayCell);
}

function setupPlanner() {
  const dayCells = document.querySelectorAll(".day-cell");

  for (let i = 0; i < dayCells.length; i++) {
    const dayCell = dayCells[i];
    dayCell.classList.add("day-cell");

    dayCell.addEventListener("dragover", (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = draggingFromPlanner ? "move" : "copy";
      dayCell.classList.add("is-drop-target");
    });

    dayCell.addEventListener("dragleave", () => {
      dayCell.classList.remove("is-drop-target");
    });

    dayCell.addEventListener("drop", (event) => {
      event.preventDefault();
      dayCell.classList.remove("is-drop-target");
      const itemId = Number(event.dataTransfer.getData("text/plain"));

      if (draggingFromPlanner && draggedPlannerItem) {
        const item = itemById[itemId];
        if (!item) return;

        if (!canAddItemToDayCell(dayCell, item, draggedPlannerItem)) return;

        const oldDayCell = draggedPlannerItem.closest(".day-cell");
        dayCell.appendChild(draggedPlannerItem);
        droppedOnDayCell = true;
        if (oldDayCell && oldDayCell !== dayCell) {
          updateAccessorySlots(oldDayCell);
        }
        updateAccessorySlots(dayCell);
        return;
      }

      addItemToDayCell(dayCell, itemId);
      droppedOnDayCell = true;
    });

    dayCell.addEventListener("click", () => {
      if (!selectedItemId) return;
      addItemToDayCell(dayCell, selectedItemId);
    });
  }
}

function getRandomItem(items) {
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

function generateRandomOutfit() {
  const outfit = {};
  for (const category in clothesByCategory) {
    if (!Object.prototype.hasOwnProperty.call(clothesByCategory, category)) {
      continue;
    }
    outfit[category] = getRandomItem(clothesByCategory[category]);
  }

  return outfit;
}

document.addEventListener("DOMContentLoaded", () => {
  setupFilters();
  setupPlanner();
  showCards();

  const loadingScreen = document.getElementById("loading-screen");
  if (loadingScreen) {
    requestAnimationFrame(() => {
      loadingScreen.classList.add("hidden");
      setTimeout(() => {
        loadingScreen.remove();
      }, 220);
    });
  }
});

function quoteAlert() {
  const fit = generateRandomOutfit();

  alert(
    "Outfit idea:\n" +
      "Top: " +
      fit.top.name +
      "\nLayer: " +
      fit.layer.name +
      "\nGlasses: " +
      fit.glasses.name +
      "\nWatch: " +
      fit.watch.name +
      "\nBottom: " +
      fit.bottom.name +
      "\nAccessory: " +
      fit.accessory.name +
      "\nShoe: " +
      fit.shoe.name,
  );
}

function removeLastCard() {
  visibleItems.pop();
  showCards();
}
