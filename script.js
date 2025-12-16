
const display = document.getElementById('display');


let currentExpression = '';


function appendValue(value) {
    if (display.value === 'Error') {
        clearDisplay();
    }

    if (display.value === '0' && value !== '.') {
        display.value = '';
    }
    
    display.value += value;
}

function clearDisplay() {
    display.value = '';
} 

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    if (display.value === '') {
        return;
    }

    try {
        const finalExpression = display.value.replace(/X/g, '*'); 

        let result = eval(finalExpression);
        

        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
        
   
}