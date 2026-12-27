export function getTicketPrice(age, isWeekend) {
    if (typeof age !== "number" || !Number.isFinite(age) || age < 0 ||
        typeof isWeekend !== "boolean") {
        return -1;
    }

    let price;

    if (age <= 12) {
        price = 8;
    } else if (age <= 17) {
        price = 12;
    } else if (age <= 59) {
        price = 15;
    } else {
        price = 10;
    }

    return isWeekend ? price + 3 : price;
}