"use strict";
let product = {
    id: 1,
    name: "demo123",
    price: 600,
    quantity: 80
};
let cart = [];
function addproduct() {
    let id;
    let name;
    let price;
    let quantity;
    cart.push(product);
    console.log("product added");
}
function remove() {
    let id = Number = 121;
    let index = cart.findIndex(p => p.id === id);
    if (index !== -1) {
        cart.splice(index, 1);
        console.log("Product Removed Successfully!");
    }
    else {
        console.log("Product Not Found!");
    }
    function display() {
        if (cart.length === 0) {
            alert("Cart is Empty!");
            return;
        }
        let output = "";
        cart.forEach(product => {
            output +=
                "ID: " + product.id +
                    "\nName: " + product.name +
                    "\nPrice: ₹" + product.price +
                    "\nQuantity: " + product.quantity +
                    "\n\n";
        });
        alert(output);
    }
}
function Bill() {
    let total = 0;
    cart.forEach(product => {
        total += product.price * product.quantity;
    });
    console.log("Total Bill = ₹" + total);
}
function menu() {
    let choice;
    switch (choice) {
        case 1:
            Product();
            break;
        case 2:
            remove();
            break;
        case 3:
            display();
            break;
        case 4:
            Bill();
            break;
        default:
            console.log("Invalid Choice!");
    }
}
