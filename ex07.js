// Create a function that generates discounts. It should receive 4 parameters:
// - Client's name
// - If it is the first purchase
// - If payment is in cash
// - Total purchase amount
// Discount rules:
// - If it is the client's first purchase, paying in cash, and the purchase is greater than R$ 1000 → 30% discount
// - If it is the client's first purchase, paying in cash, and the purchase is less than R$ 500 → 10% discount
// - If it is the client's first purchase, paying in cash, and the purchase is less than R$ 1000 → 20% discount
// - If it is the client's first purchase, NOT paying in cash, and the purchase is greater than R$ 1000 → 20% discount
// - If it is the client's first purchase, NOT paying in cash, and the purchase is less than R$ 500 → 5% discount
// - If it is the client's first purchase, NOT paying in cash, and the purchase is less than R$ 1000 → 10% discount
// - If it is NOT the client's first purchase, paying in cash, and the purchase is greater than R$ 1000 → 20% discount
// - If it is NOT the client's first purchase, paying in cash, and the purchase is less than R$ 500 → 5% discount
// - If it is NOT the client's first purchase, paying in cash, and the purchase is less than R$ 1000 → 10% discount
// - If it is NOT the client's first purchase, NOT paying in cash, and the purchase is greater than R$ 1000 → 10% discount
// - If it is NOT the client's first purchase, NOT paying in cash, and the purchase is less than R$ 500 → NO DISCOUNT
// - If it is NOT the client's first purchase, NOT paying in cash, and the purchase is less than R$ 1000 → 5% discount
// The function should print:
// - If the client received a discount, print a thank you message with the total purchase amount and the discount value.
// - If the client did not receive a discount, print a thank you message with the total purchase amount and a note that no discount was applied.

let calculateDiscount = (clientName, isFirstPurchase, isPayingCash, totalPurchase) => {
    let discount = 0;
    if (isFirstPurchase) {
        if (isPayingCash) {
            if (totalPurchase > 1000) {
                discount = 30;
            } else if (totalPurchase < 500) {
                discount = 10;
            } else {
                discount = 20;
            }
        } else {
            if (totalPurchase > 1000) {
                discount = 20;
            } else if (totalPurchase < 500) {
                discount = 5;
            } else {
                discount = 10;
            }
        }
    } else {
        if (isPayingCash) {
            if (totalPurchase > 1000) {
                discount = 20;
            } else if (totalPurchase < 500) {
                discount = 5;
            } else {
                discount = 10;
            }
        } else {
            if (totalPurchase > 1000) {
                discount = 10;
            } else if (totalPurchase < 500) {
                discount = 0;
            } else {
                discount = 5;
            }
        }
    }

    if (discount > 0) {
        console.log(`Thank you ${clientName}, your purchase of R$${totalPurchase.toFixed(2)} received a discount of ${discount}%.`);
    } else {
        console.log(`Thank you ${clientName}, your purchase of R$${totalPurchase.toFixed(2)} did not receive a discount.`);
    }
};
calculateDiscount("Maria", true, true, 1200); // Example usage