var css = document.querySelector("h3");
var color1 = document.querySelector(".color1");
var color2 = document.querySelector(".color2");
var body = document.getElementById("gradient");
var randomBtn = document.getElementById("randomBtn");

css.textContent = "linear-gradient(to right, rgb(255, 0, 0), rgb(255, 255, 0));";

color1.addEventListener("input", setColorPicker);
color2.addEventListener("input", setColorPicker);
randomBtn.addEventListener("click", randomValuesGen);

function randomValuesGen(argument) {
	color1.value = generateRandomHexColor();
	color2.value = generateRandomHexColor();
	setColorPickerAnimated();
}

function generateRandomHexColor() {
    const randomNum = Math.floor(Math.random() * 16777215);
    return '#' + randomNum.toString(16).padStart(6, '0');
};

function setColorPickerAnimated() {
    const newGradient = `linear-gradient(to right, ${color1.value}, ${color2.value})`;
    body.style.setProperty("--new-gradient", newGradient);
    body.classList.add("animate");
    css.textContent = newGradient + ";";
}

function setColorPicker(){
	body.style.background = 
	"linear-gradient(to right, "
	+ color1.value 
	+ ", " 
	+ color2.value
	+")";
	css.textContent = body.style.background + ";";
}

body.addEventListener("transitionend", function(event) {
    if (event.propertyName === "opacity" && event.pseudoElement === "::before") {
        body.style.background = body.style.getPropertyValue("--new-gradient");
        body.classList.remove("animate");
    }
});