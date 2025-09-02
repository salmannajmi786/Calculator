let a = "";

function appendValue(value) {
    a += value;
    document.getElementById("display").value = a;
}

function clearDisplay() {
    a = "";
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        let result = eval(a);
        document.getElementById("display").value = result;
        a = result.toString();
    } catch (error) {
        document.getElementById("display").value = "Error";
        a = "";
    }
}
