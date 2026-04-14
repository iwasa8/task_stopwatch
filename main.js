
const stopWatch = document.getElementById("stopWatch");
const startBt = document.getElementById("start");
const stopBt = document.getElementById("stop");
const resetBt = document.getElementById("reset");

let startTime;
let stopTime = 0;
let intervalTime;

function displayTime() {
    const countTime = new Date(Date.now() - startTime + stopTime);
    const h = String(countTime.getHours() - 9).padStart(2, "0");
    const m = String(countTime.getMinutes()).padStart(2, "0");
    const s = String(countTime.getSeconds()).padStart(2, "0");
    const ms = String(countTime.getMilliseconds()).substring(0, 2);
    stopWatch.textContent =  `${h}:${m}:${s}:${ms}`;
// intervalTime = setInterval(displayTime, 120);
};
startBt.addEventListener("click", () => {
  startBt.disabled = true;
  stopBt.disabled = false;
  resetBt.disabled = false;
  startTime = Date.now();
  intervalTime = setInterval(displayTime, 120);
});

stopBt.addEventListener("click", function() {
  startBt.disabled = false;
  stopBt.disabled = true;
  resetBt.disabled = false;
  clearInterval(intervalTime);
  stopTime += Date.now() - startTime;
});

resetBt.addEventListener("click", () => {
 startBt.disabled = false;
 stopBt.disabled = true;
 resetBt.disabled = true;
 clearInterval(intervalTime);
 stopTime = 0;
 stopWatch.textContent =  `00:00:00:00`;
});