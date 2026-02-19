const purpleButton = document.getElementById("purple");
const torquoiseBlueButton = document.getElementById("torquoise-blue");
const darkBlueButton = document.getElementById("dark-blue");

const number = document.getElementById("number");
purpleButton.addEventListener("click", function() {
    number.style.backgroundColor = "#b137a8";
});
torquoiseBlueButton.addEventListener("click", function() {
    number.style.backgroundColor = "#00e0ff";
});
darkBlueButton.addEventListener("click", function() {
    number.style.backgroundColor = "#0a0066";
});