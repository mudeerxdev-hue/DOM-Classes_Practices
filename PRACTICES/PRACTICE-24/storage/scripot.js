// localStorage.setItem("theme", "light");
// localStorage.setItem("username", "Ahmed");

// const clearbtn = document.getElementById("clearbtn");
// const updatebtn = document.getElementById("updatebtn");
// const clearallbtn = document.getElementById("clearallbtn");

// clearbtn.addEventListener("click", function () {
//   localStorage.removeItem("theme");
// });
// updatebtn.addEventListener("click", function () {
//   localStorage.setItem("theme", "dark");
// });
// clearallbtn.addEventListener("click", function () {
//   localStorage.clear();
// });

// localStorage.setItem(
//   "userDetails",
//   JSON.stringify({
//     username: "test",
//     age: 23,
//     admin: false,
//     city: "peshawar",
//   }),
// );
// sessionStorage.setItem("test", "asdf");

// const userData = JSON.parse(localStorage.getItem("userDetails"));
// console.log(userData);

// localStorage.setItem("userName", "Mudeer khan ");

// let userName = localStorage.getItem("userName");
// console.log(userName);

// let username = localStorage.getItem("username");
// console.log(username);

// console.log(localStorage.removeItem("username"));
// console.log(localStorage.removeItem("userName"));

// localStorage.clear();

// localStorage.setItem("age", 25);
// const age = localStorage.getItem("age");
// console.log(age);
// console.log(typeof age);

// const age = localStorage.getItem("age");// xxxxxxxxxxxx
// console.log(age + 5); // xxxxxxxxxxxxxxxxxxxxxxxx

// const age = Number(localStorage.getItem("age"));
// console.log(age + 5);
// localStorage.clear();

//////////////////////////////////////////////////////////////

// Task 1: Save Data to Local Storage

const usernameInput = document.getElementById("saveData");
const usernameBtn = document.getElementById("savedData");

usernameBtn.addEventListener("click", function (event) {
  event.preventDefault();

  if (usernameInput.value.trim() === "") {
    alert("please enter your data");
  } else {
    localStorage.setItem("username", usernameInput.value);
    console.log("Name Saved Successfully");
    usernameInput.value = "";
  }
});

// Task 2: Display Saved Data
const displayName = document.getElementById("displayData");
const savedName = localStorage.getItem("username");

if (savedName) {
  displayName.textContent = "Saved Name : " + savedName;
} else {
  displayName.textContent = "No name is found";
}

// Task 3: Update Saved Data
const input_3 = document.getElementById("input-3");
const saveName = document.getElementById("saveName");
const showName_3 = document.getElementById("showName-3");
