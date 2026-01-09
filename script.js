let input = document.querySelector("input");

function clearAll() {
    input.value = "";
}

function clearOne() {
    input.value = input.value.slice(0, -1)
}

function getNumber(button) {
    input.value += button.textContent;
    console.log(button.textContent);
}

function getOperator(Operator) {
    input.value += Operator.textContent;
}

function equal() {
    if (input.value == "") {
        return alert("Syntex Error");
    }
    let result = eval(input.value);
    input.value = "";
    input.value += result;
    console.log(result);

}

function square() {
    if (input.value == "") {
        return alert("Please Enter value first");
    }
    input.value = input.value * input.value;
}

function squareRoot() {
    if (input.value == "") {
        return alert("Please Enter value first");
    }
    input.value = Math.sqrt(input.value)
}

function naturalLog() {
    if (input.value == "") {
        return alert("Please Enter value first");
    }
    input.value = Math.log(input.value);
}

function exponent() {
    if (input.value == "") {
        return alert("Please Enter value first");
    }
    input.value = Math.exp(input.value)
}

function sin() {
    if (input.value == "") {
        return alert("Please Enter value first");
    }
    let angleRadian = Math.PI / input.value;
    input.value = Math.sin(angleRadian);
}

function cos() {
    if (input.value == "") {
        return alert("Please Enter value first");
    }
    let angleRadian = Math.PI / input.value;
    input.value = Math.cos(angleRadian);
}

function tan() {
    if (input.value == "") {
        return alert("Please Enter value first");
    }
    let angleRadian = Math.PI / input.value;
    input.value = Math.tan(angleRadian);
}