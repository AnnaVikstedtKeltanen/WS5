// ex 1
// Constant written in UPPER_SNAKE_CASE
const MAX_USERS = 100;

// Variable written in lowerCamelCase
let userName = "johnDoe";

// Function written in lowerCamelCase
function getUserData(id) {
    return { id, name: "John" };
}
//ex 2
if (userCount > 0) {
    console.log("Users found", userCount);
}
//ex 3
function greetUser(name) {
    return(`Hello, ${name}!`);
}

function addNumbers(a, b) {
    return a + b;
}

//ex 4
/**
 * Calculates the total price including VAT based on the net price.
 * Uses a VAT rate of 20%.
 *  @param {number} netPrice - Price before VAT is applied.
 * @returns {number} The total price including VAT.
 */
function calculateTotalWithVat(netPrice) {
    const VAT_RATE = 0.2; // 20% VAT
    return netPrice * (1 + VAT_RATE); // Assuming 20% VAT
}