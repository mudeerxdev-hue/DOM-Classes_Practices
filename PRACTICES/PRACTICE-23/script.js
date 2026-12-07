const title = document.getElementById("title");
console.log(title.parentElement);

title.parentElement.style.backgroundColor = "lightyellow";

const card = document.getElementById("card");
console.log(card.children);
console.log(card.children.length);

/////////////////////////////////////////////

const menu = document.getElementById("menu");
console.log(menu.firstElementChild);
console.log(menu.lastElementChild);

menu.firstElementChild.style.color = "red";
menu.lastElementChild.style.fontWeight = "bold";

////////////////////////////////////////////////// 

const first = document.getElementById("first");
console.log(first.nextElementSibling);

const second = first.nextElementSibling;
const third = second.nextElementSibling;
console.log(third.textContent);

console.log(third.previousElementSibling.textContent);

////////////////////////////////////////////////////////

const button = document.querySelector(".buy-btn");
const card2 = button.closest(".product-card");
console.log(card2);
