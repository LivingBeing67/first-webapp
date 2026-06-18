// Grab the elements we need from the page.
const button = document.getElementById("clickButton");
const counter = document.getElementById("counter");

let clicks = 0;

// Run this function every time the button is clicked.
button.addEventListener("click", () => {
  clicks++;
  const times = clicks === 1 ? "time" : "times";
  counter.textContent = `You've clicked ${clicks} ${times}!`;
});
