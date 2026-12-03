type PaymentMethod = "UPI" | "CreditCard" | "PayPal";

function makePayment(method: PaymentMethod) {
    switch (method) {
        case "UPI":
            console.log("UPI payment selected");
            break;

        case "CreditCard":
            console.log("Credit Card payment selected");
            break;

        case "PayPal":
            console.log("PayPal payment selected");
            break;
    }
}

makePayment("UPI");
makePayment("CreditCard");