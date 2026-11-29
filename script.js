const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const inputInvalid = document.getElementById("input-invalid");
const itemList = document.getElementById("item-list");
const clearBtn = document.getElementById("items-clear");
const itemFilter = document.getElementById("filter");
const formBtn = itemForm.querySelector("button");
let isEditMode = false;

function displayItems() {
  const itemsFromStorage = getItemsFromStorage();

  itemsFromStorage.forEach((item) => addItemToDOM(item));
}

function addItem(e) {
  e.preventDefault();

  const newItem = itemInput.value.trim();

  // Validate Input
  if (newItem == "") {
    inputInvalid.innerText = "Oops! Please enter a task first";
    inputInvalid.style.display = "block";
    return;
  } else {
    inputInvalid.innerText = "";
    inputInvalid.style.display = "none";
  }

  if (isEditMode) {
    const itemToEdit = itemList.querySelector(".edit-mode");

    removeItemFromStorage(itemToEdit.textContent);
    itemToEdit.remove();

    formBtn.innerHTML = "<i class='bi bi-plus'></i> Add Task";
    formBtn.classList.replace("btn-primary", "btn-dark");

    isEditMode = false;
  } else {
    if (checkIfItemExists(newItem)) {
      inputInvalid.innerText = "That task already exists!";
      inputInvalid.style.display = "block";
      return;
    } else {
      inputInvalid.innerText = "";
      inputInvalid.style.display = "none";
    }
  }

  addItemToDOM(newItem);

  addItemToStorage(newItem);

  // Clear input
  itemInput.value = "";
  checkUI();
}

function checkIfItemExists(item) {
  const itemsFromStorage = getItemsFromStorage();

  return itemsFromStorage.includes(item);
}

function addItemToDOM(item) {
  // Create list item
  const li = document.createElement("li");
  li.className = "list-item";
  li.textContent = item;

  // Create delete icon
  const icon = createIcon("bi bi-x");
  li.appendChild(icon);

  // Add item to list
  itemList.appendChild(li);
}

function addItemToStorage(item) {
  const itemsFromStorage = getItemsFromStorage();

  itemsFromStorage.push(item);
  localStorage.setItem("item", JSON.stringify(itemsFromStorage));
}

function getItemsFromStorage() {
  let itemsFromStorage;

  if (localStorage.getItem("item") === null) {
    itemsFromStorage = [];
  } else {
    itemsFromStorage = JSON.parse(localStorage.getItem("item"));
  }

  return itemsFromStorage;
}

function createIcon(classes) {
  const icon = document.createElement("i");
  icon.className = classes;

  return icon;
}

function onclickItem(e) {
  if (e.target.classList.contains("bi-x")) {
    removeItem(e.target.parentElement);
  } else {
    setItemToEdit(e.target.closest("li"));
  }
}

function clearItems() {
  itemList.innerHTML = "";
  localStorage.removeItem("item");
  checkUI();
}

function removeItem(item) {
  item.remove();
  removeItemFromStorage(item.textContent);
  checkUI();
}

function setItemToEdit(item) {
  isEditMode = true;
  itemList.querySelectorAll("li").forEach((item) => {
    item.classList.remove("edit-mode");
    item.style.color = "";
  });

  item.classList.add("edit-mode");

  item.style.color = "var(--color-error)";
  itemInput.value = item.textContent;

  formBtn.innerHTML = '<i class="bi bi-pencil"></i> Update Item';
  formBtn.classList.replace("btn-dark", "btn-primary");
}

function removeItemFromStorage(item) {
  let itemsFromStorage = getItemsFromStorage();

  itemsFromStorage = itemsFromStorage.filter((i) => i !== item);

  localStorage.setItem("item", JSON.stringify(itemsFromStorage));
}

function checkUI() {
  const items = itemList.querySelectorAll("li");

  if (items.length === 0) {
    clearBtn.style.display = "none";
    itemFilter.style.display = "none";
  } else {
    clearBtn.style.display = "block";
    itemFilter.style.display = "block";
  }
}

function filterItems(e) {
  const items = itemList.querySelectorAll("li");
  const text = e.target.value.toLowerCase();

  items.forEach((item) => {
    const itemName = item.firstChild.textContent.toLocaleLowerCase();
    if (itemName.indexOf(text) !== -1) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}

// Event Listener
itemForm.addEventListener("submit", addItem);
itemList.addEventListener("click", onclickItem);
clearBtn.addEventListener("click", clearItems);
itemFilter.addEventListener("input", filterItems);
document.addEventListener("DOMContentLoaded", displayItems);

checkUI();

