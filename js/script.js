                                                                                function getStarted() {
    document.getElementById("homeButton").textContent =
        "Let's explore JavaScript concepts!";
}


function variableDeclaration() {

    var name = "John";
    let age = 30;
    const gstRate = 5;

    document.getElementById("variableDeclaration").textContent =
        `Name: ${name} | Age: ${age} | GST Rate: ${gstRate}%`;
}


var globalVariable =
    "I am a global variable and can be accessed from anywhere.";
function globalVariableDeclaration() {
    document.getElementById("globalVariableOutput").textContent =
        globalVariable;
}


function functionScopeDemo() {
    function exampleFunction() {
        var functionVariable = "I am a function-scoped variable.";
        return functionVariable;
    }
    document.getElementById("functionScopeOutput").textContent =
        exampleFunction();
}


function blockScopeDemo() {
    let output = "";
    if (true) {
        let blockVariable = "I am a block-scoped variable.";
        output = blockVariable;
    }
    document.getElementById("blockScopeOutput").textContent =
        output;
}


function showOutput() {
    function outerFunction() {
        let outerVariable = "I am an outer variable.";
        function innerFunction() {
            return outerVariable;
        }
        return innerFunction();
    }
    document.getElementById("Output").textContent =
        outerFunction();
}


function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn")
.addEventListener("click", function() {
    let total = calculateTotal(100, 2);
    document.getElementById("declarationOutput").textContent =
        "Total Price: ₹" + total;
});

const calculateGST = function(amount) {
    return amount * 0.05;
};
document.getElementById("expressionBtn")
.addEventListener("click", function() {
    let gst = calculateGST(200);
    document.getElementById("expressionOutput").textContent =
        "GST (5%): ₹" + gst;
});

const calculateDiscount = (amount) => {
    return amount * 0.10;
};
document.getElementById("arrowBtn")
.addEventListener("click", function() {

    let discount = calculateDiscount(500);

    document.getElementById("arrowOutput").textContent =
        "Discount (10%): ₹" + discount;
});
document.getElementById("anonymousBtn")
.addEventListener("click", function() {
    document.getElementById("anonymousOutput").textContent =
        "Anonymous function executed successfully!";
});
let iifeMessage = (function() {
    return "Application initialized successfully!";
})();
document.getElementById("iifeBtn")
.addEventListener("click", function() {
    document.getElementById("iifeOutput").textContent =
        iifeMessage;
});


const mouseBox = document.getElementById("mouseBox");
const mouseOutput = document.getElementById("mouseOutput");

mouseBox.addEventListener("click", function() {
    mouseOutput.textContent = "Mouse clicked!";
});

mouseBox.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Mouse double-clicked!";
});

mouseBox.addEventListener("mouseover", function() {
    mouseOutput.textContent = "Mouse is over the box!";
});

mouseBox.addEventListener("mouseout", function() {
    mouseOutput.textContent = "Mouse moved outside the box!";
});

mouseBox.addEventListener("mousedown", function() {
    mouseOutput.textContent = "Mouse button pressed!";
});

mouseBox.addEventListener("mouseup", function() {
    mouseOutput.textContent = "Mouse button released!";
});

mouseBox.addEventListener("mousemove", function() {
    mouseOutput.textContent = "Mouse is moving!";
});

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function(event) {
    keyboardOutput.textContent =
        "Key pressed: " + event.key;
});

keyboardInput.addEventListener("keyup", function(event) {
    keyboardOutput.textContent =
        "Key released: " + event.key;
});

const eventForm = document.getElementById("eventForm");
const eventName = document.getElementById("eventName");
const formOutput = document.getElementById("formOutput");

eventName.addEventListener("input", function() {
    formOutput.textContent = "You are entering your name.";
});
eventName.addEventListener("change", function() {
    formOutput.textContent = "Name value changed.";
});
eventName.addEventListener("focus", function() {
    formOutput.textContent = "Input field is focused.";
});
eventName.addEventListener("blur", function() {
    formOutput.textContent = "Input field lost focus.";
});
eventForm.addEventListener("submit", function(event) {
    event.preventDefault();
    formOutput.textContent =
        "Form submitted by " + eventName.value;
});

window.addEventListener("load", function() {
    document.getElementById("windowOutput").textContent =
        "Window loaded successfully!";
});
document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML document has been loaded and parsed.");
});

window.addEventListener("resize", function() {
    document.getElementById("windowOutput").textContent =
        "Window size changed!";
});

window.addEventListener("scroll", function() {
    document.getElementById("scrollOutput").textContent =
        "You are scrolling the page!";
});


const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const domButton = document.getElementById("domButton");

domButton.onclick = function() {
    document.getElementById("domOutput").textContent =
        "DOM event property executed!";
};

const addListenerButton =
    document.getElementById("addListenerButton");

addListenerButton.addEventListener("click", function() {
    document.getElementById("addListenerOutput").textContent =
        "Event listener executed successfully!";
});

const removeListenerButton =
    document.getElementById("removeListenerButton");

const removeButton = document.getElementById("removeButton");

const removeOutput = document.getElementById("removeOutput");

function showMessage() {
    removeOutput.textContent = "Click event is active!";
}

removeListenerButton.addEventListener("click", showMessage);

removeButton.addEventListener("click", function() {
    removeListenerButton.removeEventListener("click", showMessage);
    removeOutput.textContent = "Click event removed!";
});


const originalButton = document.getElementById("originalButton");

const programmaticButton =
    document.getElementById("programmaticButton");

originalButton.addEventListener("click", function() {
    document.getElementById("clickOutput").textContent =
        "Original button was clicked!";
});

programmaticButton.addEventListener("click", function() {
    originalButton.click();
});

const dispatchButton = document.getElementById("dispatchButton");

dispatchButton.addEventListener("click", function() {
    const clickEvent = new Event("click");
    dispatchButton.dispatchEvent(clickEvent);
});

dispatchButton.addEventListener("click", function() {
    document.getElementById("dispatchOutput").textContent =
        "Click event dispatched successfully!";
});


const customEventButton =
    document.getElementById("customEventButton");

customEventButton.addEventListener("studentMessage", function(event) {
    document.getElementById("customOutput").textContent =
        event.detail.message;
});

customEventButton.addEventListener("click", function() {
    const myEvent = new CustomEvent("studentMessage", {
        detail: {
            message: "Custom event executed successfully!"
        }
    });

    customEventButton.dispatchEvent(myEvent);
});

document.getElementById("alertButton")
.addEventListener("click", function() {
    alert("Welcome to JavaScript Popup Boxes!");
});

document.getElementById("confirmButton")
.addEventListener("click", function() {

    let result = confirm("Do you want to continue?");

    if (result) {
        document.getElementById("confirmOutput").textContent =
            "You clicked OK!";
    } else {
        document.getElementById("confirmOutput").textContent =
            "You clicked Cancel!";
    }
});

document.getElementById("promptButton")
.addEventListener("click", function() {

    let name = prompt("Enter your name:");

    if (name === null) {
        document.getElementById("promptOutput").textContent =
            "You cancelled the prompt.";
    } else if (name.trim() === "") {
        document.getElementById("promptOutput").textContent =
            "You did not enter a name.";
    } else {
        document.getElementById("promptOutput").textContent =
            "Hello, " + name + "!";
    }
});

let cart = [];

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(function(item, index) {

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        const name = document.createElement("span");
        name.className = "cart-item-name";
        name.textContent = item.name;

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.dataset.action = "decrease";
        minus.dataset.index = index;

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.dataset.action = "increase";
        plus.dataset.index = index;

        controls.append(minus, quantity, plus);

        const price = document.createElement("span");
        price.textContent =
            "₹" + (item.price * item.quantity).toFixed(2);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove-btn";
        remove.dataset.action = "remove";
        remove.dataset.index = index;

        itemElement.append(name, controls, price, remove);

        cartItems.appendChild(itemElement);

    });

    calculateBill();

}

document.querySelectorAll("#food-menu .add-btn")
.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        document.getElementById("orderOutput").textContent =
            name + " added to cart!";

        document.getElementById("orderReceipt").innerHTML = "";

        displayCart();

    });

});


document.getElementById("cartItems")
.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);

    if (!Number.isInteger(index) || !cart[index]) return;

    if (button.dataset.action === "increase") {

        cart[index].quantity++;

    }

    else if (button.dataset.action === "decrease") {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

    }

    else if (button.dataset.action === "remove") {

        cart.splice(index, 1);

    }

    displayCart();

});

function calculateBill() {

    let subtotal = 0;

    cart.forEach(function(item) {
        subtotal += item.price * item.quantity;
    });

    const gst = subtotal * 0.05;
    const discount = calculateDiscount(subtotal);
    const total = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        total.toFixed(2);

    return { subtotal, gst, discount, total };

}


document.getElementById("clearCartButton")
.addEventListener("click", function() {

    cart = [];

    displayCart();

    document.getElementById("orderOutput").textContent =
        "Cart cleared successfully!";

    document.getElementById("orderReceipt").innerHTML = "";

});

function displayReceipt(customerName, items, bill) {

    const receipt = document.getElementById("orderReceipt");

    receipt.innerHTML = "";

    const box = document.createElement("div");
    box.className = "receipt";

    const heading = document.createElement("h2");
    heading.textContent = "Campus Canteen - Final Bill";

    const customer = document.createElement("p");
    customer.textContent = "Customer: " + customerName;

    box.append(heading, customer);

    items.forEach(function(item) {

        const row = document.createElement("div");
        row.className = "receipt-row";

        const name = document.createElement("span");
        name.textContent = item.name + " × " + item.quantity;

        const price = document.createElement("span");
        price.textContent =
            "₹" + (item.price * item.quantity).toFixed(2);

        row.append(name, price);
        box.appendChild(row);

    });

    box.appendChild(document.createElement("hr"));

    const details = [
        ["Subtotal", bill.subtotal],
        ["GST (5%)", bill.gst],
        ["Discount (10%)", -bill.discount],
        ["Final Total", bill.total]
    ];

    details.forEach(function(detail, index) {

        const row = document.createElement("div");
        row.className = "receipt-row";

        if (index === 3) {
            row.classList.add("receipt-total");
        }

        const label = document.createElement("span");
        label.textContent = detail[0];

        const value = document.createElement("span");

        value.textContent =
            (detail[1] < 0 ? "- ₹" : "₹") +
            Math.abs(detail[1]).toFixed(2);

        row.append(label, value);
        box.appendChild(row);

    });

    const thanks = document.createElement("p");
    thanks.textContent = "Thank you for ordering!";

    box.appendChild(thanks);

    receipt.appendChild(box);

}


document.getElementById("placeOrderButton")
.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Please add items to your cart first!");
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to place this order?"
    );

    if (!confirmation) {
        document.getElementById("orderOutput").textContent =
            "Order confirmation cancelled.";
        return;
    }

    const customerName = prompt("Enter your name:");

    if (customerName === null) {
        document.getElementById("orderOutput").textContent =
            "Order cancelled.";
        return;
    }

    if (customerName.trim() === "") {
        alert("Please enter your name!");
        return;
    }

    const orderedItems = cart.map(function(item) {
        return { ...item };
    });

    const bill = calculateBill();

    displayReceipt(customerName.trim(), orderedItems, bill);

    document.getElementById("orderOutput").textContent =
        "Order placed successfully!";

    alert(
        "Order placed successfully!\n" +
        "Customer: " + customerName.trim() +
        "\nTotal Amount: ₹" + bill.total.toFixed(2)
    );

    cart = [];

    displayCart();

});
