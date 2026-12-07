// const userInput = document.getElementById("username");
// const showBtn = document.getElementById("showBtn");
// const result = document.getElementById("result");

// showBtn.addEventListener("click", function () {
//   result.textContent = userInput.value;
// });

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();

  if (name === "") {
    message.textContent = "Please Enter your name!";
  } else {
    message.textContent = `Welcome ${name}`;
  }
});

const terms = document.getElementById("terms");
console.log(terms.checked);

if (!terms.checked) {
  message.textContent = "Please accept the terms.";
} else {
  message.textContent = "Terms accepted.";
}

const selectedShift = document.querySelector('input[name="shift"]:checked');
if (selectedShift) {
  console.log(selectedShift.value);
} else {
  console.log("No shift selected");
}

const course = document.getElementById("course");
console.log(course.value);
