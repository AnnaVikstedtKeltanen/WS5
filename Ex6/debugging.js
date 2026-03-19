//1
try {
    let result = undefinedVariable + 10; // This will throw a ReferenceError

} catch (error) {
    console.log("Error caught:", error.message);
}
//2
const safeResult = 10 +5;
console.log("Safe result:", safeResult);

//3 custom error example
function checkAge(age) {
    if (age < 0) {
        throw new Error("Age cannot be negative"); // my custom error message
    }
    return age * 2;
}

try {
    console.log(checkAge(-5)); // test error
} catch (e) {
    console.log("Error:", e.message);
}

//4
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

function calculate() {
    divide(10, 0);
}

try {
    calculate();
} catch (e) {
    console.log("Stack Trace:", e.stack);
}