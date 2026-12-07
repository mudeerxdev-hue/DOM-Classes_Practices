let paragraph = document.getElementById("para");

// console.log(paragraph.innerHTML);
// console.log(paragraph.textContent);

paragraph.innerHTML = "Hello world";

// css styling
paragraph.style.color = "red";
paragraph.style.backgroundColor = "black";
paragraph.style.borderRadius = "5px";
paragraph.style.textAlign = "center";
paragraph.style.boxShadow = "blue";
paragraph.style.padding = "10px";

// set and changing attribute value
let heart = document.getElementById("heart");
console.log(heart.getAttribute("src"));
heart.style.borderRadius = "15px";
heart.style.height = "300px";
heart.style.width = "300px";
heart.style.margin = " 0% 38% ";
console.log(heart.getAttribute("alt"));

let heartAttributeValue = heart.getAttribute("alt");

if (!heartAttributeValue) {
  heart.setAttribute("alt", "Heart Icons");
} else {
  alert("alt attribute value already exist");
}

let toogleBtn = document.getElementById("toggle-btn");

let isExist = toogleBtn.classList.contains("highlight");
toogleBtn.addEventListener("click", function () {
  paragraph.classList.toogleBtn("highlight");
});
