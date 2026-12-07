let inpute = document.getElementById("inpute");
let btn = document.getElementById("btn");
let showitem = document.getElementById("list");
let clearBtn = document.getElementById("clearBtn");
let counter = document.getElementById("counter");

// Function to update counter
function updateCounter() {
  counter.textContent = "Total Items: " + showitem.children.length;
}

// Task 1 and 2: Add Item and Prevent Empty Items

btn.addEventListener("click", function () {
  if (inpute.value.trim() === "") {
    alert("Item cannot be empty");
    return;
  }

  let li = document.createElement("li");

  li.textContent = inpute.value;

  showitem.appendChild(li);

  inpute.value = "";

  updateCounter();
});

// Task 3: Delete Item using Event Delegation

let deleteTimer;

showitem.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    let clickedItem = event.target;

    clearTimeout(deleteTimer);

    deleteTimer = setTimeout(function () {
      clickedItem.remove();

      updateCounter();
    }, 300);
  }
});

// Task 4: Mark Item as Completed

showitem.addEventListener("dblclick", function (event) {
  if (event.target.tagName === "LI") {
    clearTimeout(deleteTimer);

    event.target.classList.toggle("completed");
  }
});

// Task 5: Clear All Items

clearBtn.addEventListener("click", function () {
  while (showitem.firstElementChild) {
    showitem.firstElementChild.remove();
  }

  updateCounter();
});
