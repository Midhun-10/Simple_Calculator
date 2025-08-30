let display = document.getElementById("display");

function appendToDisplay(input) {

    if(display.value == 'error'){
        display.value='';
    }
    
    display.value += input;
}

function calculate() {
    try {
        display.value = eval(display.value)
    } catch (error) {
        display.value='error';
    }
}

function back() {
    display.value = (display.value).slice(0, (display.value).length - 1);
}

function percent() {
    display.value /= 100;
}

function allClear() {
    display.value = '';
}

