/**
 * ☕ Bean & Brew Cafe
 *
 * Bean & Brew, the cozy neighborhood cafe, wants to go digital! They
 * need a system that calculates the total price of a coffee order.
 * Here's their menu:
 *
 * Base price by size:
 *   - "small"  → $3.00
 *   - "medium" → $4.00
 *   - "large"  → $5.00
 *
 * Add-on for coffee type:
 *   - "regular"    → +$0.00
 *   - "latte"      → +$1.00
 *   - "cappuccino" → +$1.50
 *   - "mocha"      → +$2.00
 *
 * Optional extras:
 *   - whippedCream → +$0.50 (if true)
 *   - extraShot    → +$0.75 (if true)
 *
 * Rules:
 *   - If size is not "small", "medium", or "large", return -1
 *   - If type is not "regular", "latte", "cappuccino", or "mocha", return -1
 *   - Return the total price rounded to 2 decimal places
 *
 * @param {string} size - "small", "medium", or "large"
 * @param {string} type - "regular", "latte", "cappuccino", or "mocha"
 * @param {{ whippedCream?: boolean, extraShot?: boolean }} extras - Optional extras
 * @returns {number} Total price or -1 for invalid input
 */
export function calculateCoffeePrice(size, type, extras = {}) {

    // Step 1: Validate size
    if (size !== "small" && size !== "medium" && size !== "large") {
        return -1;
    }

    // Step 2: Validate coffee type
    if (type !== "regular" && type !== "latte" &&
        type !== "cappuccino" && type !== "mocha") {
        return -1;
    }

    // Step 3: Calculate base price
    let price;

    if (size === "small") {
        price = 3;
    } else if (size === "medium") {
        price = 4;
    } else {
        price = 5;
    }

    // Step 4: Add coffee type price
    if (type === "regular") {
        price += 0;
    } else if (type === "latte") {
        price += 1;
    } else if (type === "cappuccino") {
        price += 1.50;
    } else {
        price += 2;
    }

    // Step 5: Add optional extras
    if (extras.whippedCream === true) {
        price += 0.50;
    }

    if (extras.extraShot === true) {
        price += 0.75;
    }

    // Step 6: Round to 2 decimal places
    return Number(price.toFixed(2));

}
