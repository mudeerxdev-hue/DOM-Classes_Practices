const parent = document.querySelector(".parent");
const child = document.querySelector(".child");

// parent.addEventListener("click", function () {
//   console.log("Parent was Clicked");
// });

// child.addEventListener("click", function () {
//   console.log("Child Was Clicked");
// });

// Step 2: Event Bubbling
const outer = document.querySelector("#outer");
const middle = document.querySelector("#middle");
const inner = document.querySelector("#inner");

// outer.addEventListener("click", () => {
//   console.log("Outer");
// });

// middle.addEventListener("click", () => {
//   console.log("Middle");
// });

// inner.addEventListener("click", () => {
//   console.log("Inner");
// });

// Step 3: Event capturing

outer.addEventListener(
  "click",
  () => {
    console.log("Outer capturing");
  },
  true,
);
inner.addEventListener("click", () => {
  console.log("Inner bubbling");
});

// Step 4: event.target vs event.currentTarget

// parent.addEventListener("click", function (event) {
//   console.log(`target ${event.target}`);
//   console.log(`currentTarget ${event.currentTarget}`);
// });

// Step 5: Stop event propagation
parent.addEventListener("click", () => {
  console.log("Parent Was Clicked");
});

child.addEventListener("click", function (event) {
  event.stopPropagation();
  console.log("Child Was clicked");
});

// Step 6: What is event delegation?
const fruits = document.querySelector("#fruits");

fruits.addEventListener("click", function (event) {
  if (event.target.matches("li")) {
    console.log(`Selected ${event.target.textContent}`);
  }
});

// Step 7: Handle dynamically added elements
const taskList = document.querySelector("#taskList");
const addTask = document.querySelector("#addTask");

taskList.addEventListener("click", function (event) {
  if (event.target.matches("li")) {
    event.target.classList.toggle("completed");
  }
});

addTask.addEventListener("click", function () {
  let newTask = document.createElement("li");

  newTask.textContent = "New Task";
  taskList.appendChild(newTask);
});
// TODO APP TRY
// const input = document.querySelector("#input");
// addTask.addEventListener("click", function (event) {
//   if (input === "") {
//     alert("Please Enter your Task");
//   } else {
//     // let name = event.target.trim();
//     let newLi = document.createElement("li");

//     newLi.textContent = `${input.value}<i class="fa-solid fa-trash"></i>`;
//     taskList.appendChild(newLi);
//   }
// });

/*Step 8: Remove an event listener*/

const myButton = document.querySelector("#myButton");
const removeButton = document.querySelector("#removeButton");

function handle() {
  console.log("Button Was Clicked!");
}

myButton.addEventListener("click", handle);

removeButton.addEventListener("click", function () {
  myButton.removeEventListener("click", handle);
  console.log("myButton was removeEventListener");
});
