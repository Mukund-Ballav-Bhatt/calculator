const screen = document.getElementById("screen");


function press(val) { screen.value += val; }
function clr() { screen.value = ""; }
function calc() {
try { screen.value = eval(screen.value); }
catch { alert("Error"); }
}


document.addEventListener("keydown", e => {
if ("0123456789+-*/".includes(e.key)) press(e.key);
if (e.key === "Enter") calc();
if (e.key === "Backspace") screen.value = screen.value.slice(0, -1);
});