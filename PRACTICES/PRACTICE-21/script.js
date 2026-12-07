const heading_1 = document.createElement("h1");
heading_1.textContent = "Welcome to create element ";
heading_1.setAttribute("class", "class_1");
heading_1.setAttribute("id", "id_1");

// document.body.appendChild(heading_1);
document.body.prepend(heading_1);

console.log(heading_1);

const para = document.getElementById("para");
const removeBtn = document.getElementById("removeBtn");

removeBtn.addEventListener("click", function () {
  para.remove();
});
