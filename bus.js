"use strict";
window.onload = () => {
    var _a, _b, _c;
    (_a = document.getElementById('submitBtn')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => {
        addNewBus();
        updateDisplay();
    });
    (_b = document.getElementById('nextBtn')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', nextBus);
    (_c = document.getElementById('prevBtn')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', prevBus);
};
let busList = [];
let currentIndex = 0;
class Bus {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
}
function addNewBus() {
    const makeInput = document.getElementById('makeInput');
    const modelInput = document.getElementById('modelInput');
    const yearInput = document.getElementById('yearInput');
    const myNewBus = new Bus(makeInput.value, modelInput.value, parseInt(yearInput.value));
    busList.push(myNewBus);
    currentIndex = busList.length - 1;
    console.log("Bus added!", myNewBus);
    makeInput.value = "";
    modelInput.value = "";
    yearInput.value = "";
}
function updateDisplay() {
    const currentBus = busList[currentIndex];
    if (currentBus) {
        document.getElementById('displayMake').innerText = currentBus.make;
        document.getElementById('displayModel').innerText = currentBus.model;
        document.getElementById('displayYear').innerText = currentBus.year.toString();
        document.getElementById('displayIndex').innerText = (currentIndex + 1).toString();
    }
}
function nextBus() {
    if (busList.length === 0)
        return;
    else if (currentIndex < busList.length - 1) {
        currentIndex++;
        updateDisplay();
    }
    else if (currentIndex === busList.length - 1) {
        currentIndex = 0;
        updateDisplay();
    }
}
function prevBus() {
    if (busList.length === 0)
        return;
    else if (currentIndex > 0) {
        currentIndex--;
        updateDisplay();
    }
    else if (currentIndex === 0) {
        currentIndex = busList.length - 1;
        updateDisplay();
    }
}
//# sourceMappingURL=bus.js.map