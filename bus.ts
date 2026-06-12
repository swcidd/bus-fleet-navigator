window.onload = () => {
    document.getElementById('submitBtn')?.addEventListener('click', () => {
        addNewBus();
        updateDisplay();
    });

    document.getElementById('nextBtn')?.addEventListener('click', nextBus);
    document.getElementById('prevBtn')?.addEventListener('click', prevBus);
};


let busList: Bus[] = [];
let currentIndex: number = 0;

class Bus {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
}

function addNewBus() {
    const makeInput = document.getElementById('makeInput') as HTMLInputElement;
    const modelInput = document.getElementById('modelInput') as HTMLInputElement;
    const yearInput = document.getElementById('yearInput') as HTMLInputElement;

    const myNewBus = new Bus(
        makeInput.value, 
        modelInput.value, 
        parseInt(yearInput.value)
    );

    busList.push(myNewBus);
    currentIndex = busList.length - 1
    console.log("Bus added!", myNewBus);

    makeInput.value = "";
    modelInput.value = "";
    yearInput.value = "";

    }

function updateDisplay() {
    const currentBus = busList[currentIndex];

    if (currentBus) {
        document.getElementById('displayMake')!.innerText = currentBus.make;
        document.getElementById('displayModel')!.innerText = currentBus.model;
        document.getElementById('displayYear')!.innerText = currentBus.year.toString();
        document.getElementById('displayIndex')!.innerText = (currentIndex + 1).toString();
    }
}

function nextBus() {
    if (busList.length === 0) return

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
    if (busList.length === 0) return

    else if (currentIndex > 0) {
        currentIndex--;
        updateDisplay();
    } 
    else if (currentIndex === 0) 
        { currentIndex = busList.length -1;
    updateDisplay()
    } 

}